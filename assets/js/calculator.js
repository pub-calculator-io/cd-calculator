function calculate(){
	const pv = input.get('starting_amount').gt(0).val();
	const years = input.get('years').val();
	const months = input.get('months').val();
	const rate = input.get('return_rate').gt(0).val();
	const tax = input.get('tax').val();
	const compound = input.get('compound').index().val();

	if(!input.valid()) return;
	
	if(!months && !years) {
		input.error(['years', 'months'], 'Enter the Deposit length');
		return;
	}
	
	const totalMonths = years * 12 + months;
	const result = calculateAmortization(pv, totalMonths, rate, getCompound(compound), tax);
	const FV = result[result.length - 1].endBalance;
	const totalInterest = result[result.length - 1].totalInterest;
	const totalTax = result[result.length - 1].totalTax;
	output.val('End Balance: $44,876.54').replace('$44,876.54', currencyFormat(FV)).set('resultA-1');
	output.val('Total Interest: $27,640.60').replace('$27,640.60', currencyFormat(totalInterest)).set('resultA-2');
	output.val('Total Tax: $2,764.06').replace('$2,764.06', currencyFormat(totalTax)).set('resultA-3');
	output.val('Interest after tax: $24,876.54').replace('$24,876.54', currencyFormat(totalInterest - totalTax)).set('resultA-4');
	showResult(result, pv);
}

function showResult(result, principal){
	let annualResults = [];
	let chartData = [[], [], [], []];
	let annualInterest = 0;
	let annualTax = 0;
	let monthlyResultsHtml = '';
	let annualResultsHtml = '';
	result.forEach((item, index) => {
		monthlyResultsHtml += `<tr>
			<td class="text-center">${index + 1}</td>
			<td>${currencyFormat(item.startBalance)}</td>
			<td>${currencyFormat(item.interestPayment)}</td>
			<td>${currencyFormat(item.taxAmount)}</td>
			<td>${currencyFormat(item.endBalance)}</td>
		</tr>`;
		annualInterest += item.interestPayment;
		annualTax += item.taxAmount;
		if((index + 1) % 12 === 0 || (index + 1) === result.length){
			let title = 'Year #{1} End'.replace('{1}', Math.ceil((index + 1) / 12).toString());
			monthlyResultsHtml += `<th class="indigo text-center" colspan="5">${title}</th>`;
		}
		if((index + 1) % 12 === 0 || (index + 1) === result.length){
			annualResults.push({
				"interestPayment": annualInterest,
				"annualTax": annualTax,
				"endBalance": item.endBalance,
				"startBalance": item.startBalance,
				"totalInterest": item.totalInterest,
				"totalTax": item.totalTax,
			});
			annualInterest = 0;
			annualTax = 0;
		}
	});
	const years = Math.ceil(result.length / 12);
	let chartLegendHtml = '';
	for(let i = 0; i <= years / 5; i++){
		chartLegendHtml += `<p class="result-text result-text--small">${i * 5} yr</p>`;
	}
	if(years % 5 !== 0){
		chartLegendHtml += `<p class="result-text result-text--small">${years} yr</p>`;
	}
	annualResults.forEach((r, index) => {
		annualResultsHtml += `<tr>
			<td class="text-center">${index + 1}</td>
			<td>${currencyFormat(r.startBalance)}</td>
			<td>${currencyFormat(r.interestPayment)}</td>
			<td>${currencyFormat(r.annualTax)}</td>
			<td>${currencyFormat(r.endBalance)}</td>
	</tr>`;
		chartData[0].push((index + 1));
		chartData[1].push(roundTo(principal, 0));
		chartData[2].push(roundTo(r.totalInterest, 0));
		chartData[3].push(roundTo(r.totalTax, 0));
	});
	const fv = result[result.length - 1].endBalance;
	const totalInterest = result[result.length - 1].totalInterest;
	const totalTax = result[result.length - 1].totalTax;
	const total = principal + totalInterest;
	const interestPercent = (totalInterest - totalTax) / total * 100;
	const taxPercent = totalTax / total * 100;
	const principalPercent = principal / total * 100;

	changeChartData([roundTo(interestPercent, 0), roundTo(principalPercent, 0), roundTo(taxPercent, 0)], chartData);
	_('chart__legend').innerHTML = chartLegendHtml;
	output.val(annualResultsHtml).set('annual-results');
	output.val(monthlyResultsHtml).set('monthly-results');
}

function getCompound(compound){
	switch(compound){
		case 0:
			return 1;
		case 1:
			return 2;
		case 2:
			return 4;
		case 3:
			return 12;
		case 4:
			return 24;
		case 5:
			return 26;
		case 6:
			return 52;
		case 7:
			return 365;
	}
}

function calculateAmortization(pv, months, rate, compound = 12, tax = 0){
	let amortization = [];
	const cc = compound / 12
	const interest = rate / 100 / compound;
	var balance = pv;
	let ratePayB = Math.pow(1 + interest, cc) - 1;
	var totalInterest = 0;
	var totalTax = 0;
	for (let i = 1; i <= months; i++) {
		let startBalance = balance;
		let interestPayment = balance * ratePayB;
		let taxAmount = interestPayment * tax / 100;
		totalInterest += interestPayment;
		balance += interestPayment - taxAmount;
		totalTax += taxAmount;

		amortization.push({
			startBalance,
			endBalance: balance,
			interestPayment,
			totalInterest,
			taxAmount,
			totalTax,
		})
	}
	return amortization;
}

function currencyFormat(num) {
	return '$' + num.toFixed(2).replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')
}