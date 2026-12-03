import React, { useEffect, useState } from 'react';
import SEO from '../components/SEO';
import axios from 'axios';
import { useFirebase } from '../context/FirebaseContext';
import { motion } from 'framer-motion';
import { collection, getDocs, addDoc, getFirestore, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

export default function Gallery() {
  // Configuración SEO para la galería
  useSEO({
    title: 'Galería de Instagram - Chez Barbotine',
    description: 'Galería de fotos recientes de Instagram de la asociación Chez Barbotine. Momentos culturales, eventos y actividades creativas.',
    keywords: 'galería, instagram, fotos, asociación, cultural, eventos',
    image: 'https://images.unsplash.com/photo-1507473885794-e6e2c5d0d33f?w=1200&h=630&fit=crop',
    type: 'gallery',
  });

  const { user, loading } = useFirebase();
  const [photos, setPhotos] = useState([]);
  const [uploadedPhotos, setUploadedPhotos] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [comments, setComments] = useState([]); // Comentarios globales
  const [newComment, setNewComment] = useState('');

  // Verificar si es administrador
  useEffect(() => {
    if (user?.email?.endsWith('@asociacion.org')) {
      setIsAdmin(true);
    }
  }, [user]);

  // Cargar fotos de Instagram
  useEffect(() => {
    async function loadInstagram() {
      try {
        const res = await axios.get('/.netlify/functions/instagram-feed');
        setPhotos(res.data.photos || []);
      } catch (err) {
        console.error('Error al cargar galería Instagram:', err);
        setPhotos([]);
      }
    }
    loadInstagram();
  }, []);

  // Cargar fotos subidas por admins
  useEffect(() => {
    async function loadUploaded() {
      if (!user) return;
      try {
        const db = getFirestore();
        const col = collection(db, 'galeria');
        const snap = await getDocs(col);
        const photos = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setUploadedPhotos(photos);
      } catch (err) {
        console.error('Error al cargar fotos subidas:', err);
      }
    }
    loadUploaded();
  }, [user]);

  // Cargar comentarios de la galería
  useEffect(() => {
    const db = getFirestore();
    const q = query(collection(db, 'galeriaComments'), orderBy('fecha', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      setComments(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  // Agregar nuevo comentario
  const handleAddComment = async (photoId, e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    if (!user) return alert('Necesitas iniciar sesión');

    try {
      const db = getFirestore();
      await addDoc(collection(db, 'galeriaComments'), {
        photoId: typeof photoId === 'string' ? photoId : photoId.id,
        userEmail: user.email,
        userName: user.displayName || user.email.split('@')[0],
        comment: newComment,
        fecha: new Date(),
        likes: 0,
      });
      setNewComment('');
    } catch (err) {
      console.error('Error adding comment:', err);
      alert('Error al publicar comentario');
    }
  };

  return (
    <section className="p-8">
      <h1 className="text-4xl font-bold text-primary mb-6">Galería Instagram</h1>

      {/* Formulario de subida para admins */}
      {isAdmin && (
        <div className="mb-6 animate-fade-in">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full bg-gray-50 border rounded p-2 mb-2"
          />
          {uploadedPhotos.length > 0 && (
            <p className="text-green-600 text-sm">Foto subida exitosamente</p>
          )}
        </div>
      )}

      {/* Galería combinada: Instagram + subidas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Fotos de Instagram */}
        {photos.map((p) => (
          <motion.div
            key={`ig-${p.id}`}
            whileHover={{ scale: 1.02 }}
            className="rounded overflow-hidden shadow-lg transition-shadow"
          >
            <img
              src={p.media_url}
              alt={p.caption || 'Foto de Instagram'}
              className="w-full h-48 object-cover"
            />
            <div className="p-2 text-center">
              <p className="text-xs font-medium text-primary">Instagram</p>
              <p className="text-sm font-medium">{p.caption || 'Sin descripción'}</p>
            </div>
            {/* Sección de comentarios por foto */}
            <div className="p-3 border-t border-gray-200 mt-2">
              <p className="text-xs text-gray-500 mb-1">Comentarios ({comments.filter(c => c.photoId === p.id).length})</p>
              <form onSubmit={(e) => handleAddComment(p.id, e)} className="mt-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Escribe un comentario..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="flex-1 bg-gray-50 border rounded p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-primary text-white px-4 rounded font-medium hover:bg-primary/90 transition-colors"
                  >
                    Enviar
                  </button>
                </div>
              </form>
              {/* Mostrar comentarios existentes */}
              {comments.filter(c => c.photoId === p.id).map((c) => (
                <div key={c.id} className="mt-2 p-2 bg-gray-50 rounded text-xs">
                  <p className="font-medium">{c.userName || 'Anónimo'}</p>
                  <p className="text-gray-600">{c.comment}</p>
                  <p className="text-gray-400 text-xs">hace {Math.floor((new Date() - c.fecha) / 86400000)}d</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Fotos subidas por admins */}
        {uploadedPhotos.map((p) => (
          <motion.div
            key={p.id}
            whileHover={{ scale: 1.02 }}
            className="rounded overflow-hidden shadow-lg transition-shadow"
          >
            <img
              src={p.url}
              alt="Foto subida por admin"
              className="w-full h-48 object-cover"
            />
            <div className="p-2 text-center">
              <p className="text-xs font-medium text-green-600">Admin subida</p>
            </div>
            {/* Admin puede ver/eliminar comentarios */}
            {isAdmin && (
              <p className="mt-1 text-xs text-gray-500">(Admin: comentarios gestionables)</p>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}