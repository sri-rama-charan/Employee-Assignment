const API_URL = '/backend_dev/gettabledata.php';

export const fetchEmployees = async () => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: 'test',
        password: '123456',
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const rawData = await response.json();

    // --- TRANSFORMATION LOGIC ---
    // The API returns { TABLE_DATA: { DATA: [...] } }
    // We need to access the inner 'DATA' array.
    const employeeDataArray = rawData.TABLE_DATA.data;

    // Convert the array of arrays into an array of objects
    const formattedEmployees = employeeDataArray.map(empArray => ({
      name: empArray[0],
      position: empArray[1],
      city: empArray[2],
      id: empArray[3], // Using the 4th element as a unique ID
      startDate: empArray[4],
      salary: empArray[5],
    }));

    return formattedEmployees;

  } catch (error) {
    console.error("Failed to fetch or process employee data:", error);
    throw error;
  }
};