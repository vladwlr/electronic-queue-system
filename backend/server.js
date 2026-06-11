console.log("Backend API prototype for electronic queue system");

const queue = [];

function createTicket(serviceName) {
  const ticket = {
    id: queue.length + 1,
    service: serviceName,
    status: "waiting"
  };

  queue.push(ticket);
  return ticket;
}

console.log(createTicket("Consultation"));
