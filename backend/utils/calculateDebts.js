function calculateDebts(members, expenses) {
  const balances = {};
  members.forEach(m => balances[m] = 0);

  expenses.forEach(exp => {
    const split = exp.amount / members.length;

    members.forEach(member => {
      if (member === exp.paidBy)
        balances[member] += exp.amount - split;
      else
        balances[member] -= split;
    });
  });

  const debts = [];
  const creditors = [];
  const debtors = [];

  for (let person in balances) {
    if (balances[person] > 0)
      creditors.push({ name: person, amount: balances[person] });
    else if (balances[person] < 0)
      debtors.push({ name: person, amount: -balances[person] });
  }

  let i = 0, j = 0;

  while (i < debtors.length && j < creditors.length) {
    const min = Math.min(debtors[i].amount, creditors[j].amount);

    debts.push({
      from: debtors[i].name,
      to: creditors[j].name,
      amount: min
    });

    debtors[i].amount -= min;
    creditors[j].amount -= min;

    if (debtors[i].amount === 0) i++;
    if (creditors[j].amount === 0) j++;
  }

  return debts;
}

module.exports = calculateDebts;
