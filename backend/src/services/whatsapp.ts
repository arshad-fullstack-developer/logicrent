import pkg from 'twilio';



export const sendWhatsAppmessage = ({ message }) => {
  client.messages
    .create({
      body: message,
      from: 'whatsapp:+14155238886',
      to: 'whatsapp:+918826882676',
    })
    .then((message) => console.log(message.sid));
};

/**
* @description for setting up the initial whatsapp message
Send a WhatsApp message
Use WhatsApp and send a message from your device to
WhatsApp logo+1 415 523 8886

with code
 
join adjective-practical


*/
