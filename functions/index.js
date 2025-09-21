const functions = require("firebase-functions");
const admin = require("firebase-admin");
const express = require("express");
const cors = require("cors");

admin.initializeApp();
const db = admin.firestore();

// Callable function for safe booking
exports.createBooking = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be signed in to book.');
  }
  const uid = context.auth.uid;
  const { busId, seats = 1, passengerDetails = {} } = data;
  if (!busId || seats <= 0) {
    throw new functions.https.HttpsError('invalid-argument', 'Invalid booking input.');
  }

  const busRef = db.collection('buses').doc(busId);
  const bookingsRef = db.collection('bookings');

  try {
    const result = await db.runTransaction(async (tx) => {
      const busSnap = await tx.get(busRef);
      if (!busSnap.exists) {
        throw new functions.https.HttpsError('not-found', 'Bus not found.');
      }
      const bus = busSnap.data();
      const available = bus.availableSeats ?? bus.totalSeats ?? 0;
      if (available < seats) {
        throw new functions.https.HttpsError('failed-precondition', 'Not enough seats available.');
      }

      tx.update(busRef, { availableSeats: available - seats });

      const newBookingRef = bookingsRef.doc();
      const bookingData = {
        userId: uid,
        busId,
        seats,
        passengerDetails,
        status: 'confirmed',
        createdAt: admin.firestore.FieldValue.serverTimestamp()
      };
      tx.set(newBookingRef, bookingData);
      return { bookingId: newBookingRef.id, bookingData };
    });

    return { success: true, ...result };
  } catch (err) {
    if (err instanceof functions.https.HttpsError) throw err;
    console.error("createBooking error:", err);
    throw new functions.https.HttpsError('internal', 'Booking failed, try again later.');
  }
});

// Example REST API using Express
const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

app.get('/buses/:id', async (req, res) => {
  const busId = req.params.id;
  const snap = await db.collection('buses').doc(busId).get();
  if (!snap.exists) return res.status(404).json({ error: 'not found' });
  res.json({ id: snap.id, ...snap.data() });
});

exports.api = functions.https.onRequest(app);
