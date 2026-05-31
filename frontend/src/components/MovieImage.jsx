import React from 'react';
import { useMovieImage } from '../utils/useMovieImage';

export default function MovieImage({ movie, type = 'poster', alt, className, ...props }) {
  const images = useMovieImage(movie);
  const src = type === 'backdrop' ? images.backdrop : images.poster;
  
  return (
    <img 
      src={src} 
      alt={alt || movie?.title || 'Movie Image'} 
      className={className} 
      {...props} 
    />
  );
}
