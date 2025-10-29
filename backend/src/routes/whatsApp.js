
client.messages
    .create({
        body: 'Your appointment is coming up on July 21 at 3PM',
        from: 'whatsapp:+14155238886',
        to: 'whatsapp:+918826882676'
    })
    .then(message => console.log(message.sid))
    .done();