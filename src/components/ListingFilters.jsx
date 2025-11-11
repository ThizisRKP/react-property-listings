import { Search } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import { Button, DateRangePicker, Input, Stepper } from './ui';

const ListingFilters = ({ onChange }) => {
  const [dates, setDates] = useState('');
  const [guests, setGuests] = useState(0);
  const [search, setSearch] = useState('');

  const handleSubmit = () => {
    onChange({ dates, guests, search });
  };

  useEffect(() => {
    // console.log('useEffect', dates, guests, search);
  }, [dates, guests, search]);

  return (
    <div className='flex flex-row items-center justify-center gap-2'>
      <Input
        className='w-[400px]'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder='Search Destinations'
      />
      <DateRangePicker
        value={dates}
        onChange={setDates}
        placeholder='Select Dates'
        minDate={new Date()}
      />
      <Stepper label='guest' value={guests} onChange={setGuests} />
      <Button onClick={handleSubmit}>
        <Search className='h-4 w-4' />
      </Button>
    </div>
  );
};
export default ListingFilters;
