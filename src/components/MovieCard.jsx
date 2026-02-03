import React from 'react';

const MovieCard = ({ movie }) => {
    return (
        <div className={'movie-card'}>
            <img src={movie.poster_path ?
                `https://image.tmdb.org/t/p/w500/${movie.poster_path}`:
                `/no-movie.png`} alt={movie.title} />

            <div className={'mt-4'}>
                <h3>{movie.title}</h3>

                <div className={'content'}>
                    <div className={'rating'}>
                        <img src={'star.svg'} alt={'Star Icon'}/>
                        <p>{movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</p>
                    </div>

                    <span>💠</span>
                    <p className={'lang'}>{movie.orginal_language}</p>

                    <span>💠</span>
                    <p className={'year'}>{movie.realease_date ? movie.realease_date.split('-')[0] : 'N/A'}</p>

                </div>
            </div>
        </div>
    );
};

export default MovieCard;
