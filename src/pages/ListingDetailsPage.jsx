import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';

import api from '@/api';
import ListingDetailsCard from '@/components/ListingDetailsCard';
import { Spinner } from '@/components/ui';

const ListingDetailsPage = () => {
  const paramsObject = useParams();
  const listingId = paramsObject.listingId;
  console.log(listingId);

  const fetchListings = async () => {
    const response = await api.get(`/api/listings/${listingId}`);
    const data = await response.data;
    console.log(data);
    return data;
  };

  // fetchListings();

  const {
    data: listing,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['listing', listingId],
    queryFn: fetchListings,
    staleTime: 2 * 60 * 1000,
  });

  return (
    <>
      {isLoading ? (
        <div className='flex justify-center'>
          <Spinner size='lg' />
        </div>
      ) : listing ? (
        <ListingDetailsCard listing={listing} />
      ) : (
        <h1>{error.message}</h1>
      )}
    </>
  );
};

export default ListingDetailsPage;

//   {
//   ['listing', 1]: { id: 1, name: 'House A', description: 'Nice place' },
//   ['listing', 2]: { id: 2, name: 'House B', description: 'Big house' }

// ['listing', 5]: { id: 5, name: 'modern app', description: 'Big house' }

// }
