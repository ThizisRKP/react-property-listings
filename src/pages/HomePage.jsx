import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import api from '@/api';
// import {
//   isListingAvailable,
//   listings as staticListings,
// } from '@/api/data/listings';
import ListingFilters from '@/components/ListingFilters';
import ListingList from '@/components/ListingList';
import { Separator, Spinner } from '@/components/ui';

const HomePage = () => {
  const [filters, setFilters] = useState({});

  const handleFilters = (newfilters) => {
    // console.log(newfilters);
    setFilters(newfilters);
  };

  const fetchListings = async () => {
    const response = await api.get('/api/listings', { params: filters });

    // console.log(response);
    return response.data;
  };

  useEffect(() => {
    // console.log(filters);
  }, [filters]);
  const {
    data: listings,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['listings', filters],

    queryFn: fetchListings,
    staleTime: 2 * 60 * 1000,
  });

  return (
    <div className='container py-4'>
      <div>
        <ListingFilters className='mb-4' onChange={handleFilters} />
        <Separator className='my-4' />
      </div>
      {isLoading ? (
        <div className='flex justify-center'>
          <Spinner size='lg' />
        </div>
      ) : error ? (
        <h1>{error.message}</h1>
      ) : (
        <ListingList listings={listings} />
      )}
    </div>
  );
};
export default HomePage;
