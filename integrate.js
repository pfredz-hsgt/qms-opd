// test_queue.js
const TARGET_URL = 'http://hsegamat.moh.gov.my/seque/terminal.php?lid=10';

// Test values (change these as needed)
const TICKET_NUMBER = '444'; 
const ROOM_ID = '21'; // 20 = Kaunter 1, 21 = Kaunter 2, 22 = Kaunter 3

async function testPost() {
  console.log(`Sending POST to ${TARGET_URL}...`);
  console.log(`Payload -> number: ${TICKET_NUMBER}, room: ${ROOM_ID}\n`);

  const formData = new URLSearchParams();
  formData.append('number', TICKET_NUMBER);
  formData.append('room', ROOM_ID);

  try {
    const response = await fetch(TARGET_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Origin': 'http://hsegamat.moh.gov.my',
        'Referer': TARGET_URL,
      },
      body: formData.toString(),
    });

    const html = await response.text();
    console.log('HTTP Status:', response.status);

    // Check if the confirmation banner exists in the returned HTML
    if (html.includes('telah dipanggil')) {
      const match = html.match(/<div class="msg success">(.*?)<\/div>/);
      const cleanMessage = match ? match[1].replace(/<[^>]*>/g, '') : 'Confirmed';
      console.log('✅ SUCCESS:', cleanMessage);
    } else {
      console.log('❌ FAILED: Request went through, but success message was not found.');
      console.log('Response preview:\n', html.slice(0, 500));
    }
  } catch (error) {
    console.error('❌ NETWORK ERROR:', error.message);
    if (error.cause) console.error('Details:', error.cause.message);
  }
}

testPost();
