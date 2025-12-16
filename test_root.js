async function testRoot() {
    try {
        console.log('Testing http://localhost:3001/ ...');
        const response = await fetch('http://localhost:3001/');
        console.log(`Status: ${response.status} ${response.statusText}`);
        const text = await response.text();
        console.log('Body length:', text.length);
        console.log('Body preview:', text.substring(0, 200));
    } catch (error) {
        console.error('Error:', error);
    }
}

testRoot();
