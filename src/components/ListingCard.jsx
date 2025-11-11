import React from 'react';
import { Link } from 'react-router-dom';

import { getImageUrl } from '@/lib/utils/images';

import { Card, CardContent } from './ui';

const ListingCard = ({ listing }) => {
  // console.log(listing);
  return (
    // localhost/listings/1, listings/2
    <Link to={`listings/${listing.id}`}>
      <Card className='w-[320px]'>
        <img
          className='h-[200px] w-full rounded-md object-cover'
          src={getImageUrl(listing.images[0])}
          // src={`/src/assets/${listing.images[0]}`}
          alt={listing.name}
        />
        <CardContent className='p-4'>
          <h2 className='mb-0 text-xl font-semibold'>{listing.name}</h2>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ListingCard;
