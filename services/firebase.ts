import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  Timestamp, 
  onSnapshot, 
  orderBy, 
  doc, 
  setDoc, 
  updateDoc 
} from 'firebase/firestore';
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAaAZXRoTv6EgEDKtPU0Y3ykqwTO7NAlL4",
  authDomain: "dungkar-travels.firebaseapp.com",
  projectId: "dungkar-travels",
  storageBucket: "dungkar-travels.firebasestorage.app",
  messagingSenderId: "288607816280",
  appId: "1:288607816280:web:092259ba27795e7d27182d",
  measurementId: "G-7W9MJGE17E"
};

let db: any;
let auth: any;

try {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
} catch (error) {
  console.warn("Firebase failed to initialize.", error);
}

// --- Auth Service ---
export const loginAdmin = (email: string, pass: string) => {
  if (!auth) return Promise.reject("Auth not initialized");
  return signInWithEmailAndPassword(auth, email, pass);
};

export const logoutAdmin = () => {
  if (!auth) return Promise.reject("Auth not initialized");
  return signOut(auth);
};

export const subscribeToAuth = (callback: (user: any) => void) => {
  if (!auth) return () => {};
  return onAuthStateChanged(auth, callback);
};

// --- Chat Service ---

// Send a message (works for both user and admin)
export const sendMessage = async (sessionId: string, text: string, sender: 'user' | 'admin') => {
  if (!db) return;
  
  const messagesRef = collection(db, 'chats', sessionId, 'messages');
  await addDoc(messagesRef, {
    text,
    sender,
    timestamp: Timestamp.now()
  });

  // Update the chat session metadata
  const sessionRef = doc(db, 'chats', sessionId);
  await setDoc(sessionRef, {
    lastMessage: text,
    updatedAt: Timestamp.now(),
    unreadCount: sender === 'user' ? 1 : 0 // Simple increment logic handled by setting 1 for now, ideally increment
  }, { merge: true });
};

// Listen to messages for a specific session
export const subscribeToMessages = (sessionId: string, callback: (msgs: any[]) => void) => {
  if (!db) return () => {};
  
  const q = query(collection(db, 'chats', sessionId, 'messages'), orderBy('timestamp', 'asc'));
  return onSnapshot(q, (snapshot) => {
    const msgs = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
    callback(msgs);
  });
};

// Admin: Listen to all chat sessions
export const subscribeToAllChats = (callback: (chats: any[]) => void) => {
  if (!db) return () => {};
  
  const q = query(collection(db, 'chats'), orderBy('updatedAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const chats = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
    callback(chats);
  });
};


// --- Booking Service ---

export const createBooking = async (bookingData: any) => {
  if (db && bookingData.email !== 'demo@test.com') { 
    try {
      const docRef = await addDoc(collection(db, "bookings"), {
        ...bookingData,
        createdAt: Timestamp.now()
      });
      return { success: true, id: docRef.id };
    } catch (e) {
      console.error("Error adding booking: ", e);
      throw e;
    }
  } else {
    // Mock Implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        const newBooking = { ...bookingData, id: Date.now().toString(), status: 'confirmed' };
        bookings.push(newBooking);
        localStorage.setItem('bookings', JSON.stringify(bookings));
        resolve({ success: true, id: newBooking.id });
      }, 1500);
    });
  }
};

// --- Review Service ---

export const addReview = async (reviewData: any) => {
  if (db) {
    return await addDoc(collection(db, "reviews"), {
      ...reviewData,
      createdAt: Timestamp.now()
    });
  } else {
    const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
    reviews.push({ ...reviewData, id: Date.now().toString(), date: new Date().toLocaleDateString() });
    localStorage.setItem('reviews', JSON.stringify(reviews));
    return Promise.resolve({ success: true });
  }
};

export const getReviewsByTourId = async (tourId: string) => {
  if (db) {
    const q = query(collection(db, "reviews"), where("tourId", "==", tourId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } else {
    const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
    return Promise.resolve(reviews.filter((r: any) => r.tourId === tourId));
  }
};