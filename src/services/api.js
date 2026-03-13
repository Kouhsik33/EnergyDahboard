const API_URL = "https://script.google.com/macros/s/AKfycbxALTif627F4NMbELd2o95CAWb2yIpoAbcmwuXBhkbpAQ6xus4KB95yXR8oPJPb-_8G/exec";

export const fetchSensorData = async () => {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    return formatSensorData(data);
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
};

const formatSensorData = (data) => {
  return {
    voltage: parseFloat(data.voltage || 0),
    current: parseFloat(data.current || 0),
    temperature: parseFloat(data.temperature || 0),
    humidity: parseFloat(data.humidity || 0),
    energy: parseFloat(data.energy_kwh || data.energy || 0),
    occupancy: checkOccupancy(data.occupancy),
    date: formatApiDate(data.date),
    time: formatApiTime(data.time)
  };
};

const checkOccupancy = (occupancyRaw) => {
  return (parseInt(occupancyRaw, 10) === 1 || 
    /^(present|occupied|detected|on|true|yes)$/i.test(String(occupancyRaw || '').trim())) ? 1 : 0;
};

const formatApiDate = (dateValue) => {
  if (!dateValue) return '--';
  if (typeof dateValue === 'string' && dateValue.includes('-') && !dateValue.includes('T')) {
    return dateValue;
  }
  const parsedDate = new Date(dateValue);
  if (Number.isNaN(parsedDate.getTime())) return '--';
  const day = String(parsedDate.getDate()).padStart(2, '0');
  const month = String(parsedDate.getMonth() + 1).padStart(2, '0');
  const year = String(parsedDate.getFullYear()).slice(-2);
  return `${day}-${month}-${year}`;
};

const formatApiTime = (timeValue) => {
  if (!timeValue) return '--';
  if (typeof timeValue === 'string' && /^\d{2}:\d{2}:\d{2}$/.test(timeValue)) {
    return timeValue;
  }
  const parsedTime = new Date(timeValue);
  if (Number.isNaN(parsedTime.getTime())) return '--';
  const hours = String(parsedTime.getHours()).padStart(2, '0');
  const minutes = String(parsedTime.getMinutes()).padStart(2, '0');
  const seconds = String(parsedTime.getSeconds()).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
};