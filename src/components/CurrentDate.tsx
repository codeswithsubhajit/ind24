import React from 'react';

const CurrentDate: React.FC = () => {
  const formattedDate: string = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <a href="#" id="date-link">
      {formattedDate}
    </a>
  );
};

export default CurrentDate;