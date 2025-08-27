let amount = "50.00";
let tokenDisplay = document.getElementById("tokenDisplay");
var paypalButtonContainer = document.getElementById("paypalButtonContainer");


fetch('/checkout')
  .then(response => 
    response.json())
  .then(data => data.clientToken)
  .then(clientToken => braintree.client.create({ authorization: clientToken }))
  .then(clientInstance => {
    return braintree.paypalCheckout.create({
      client: clientInstance,
    })
  }).then((paypalCheckout) => {
    paypalCheckout.loadPayPalSDK({
      currency: 'GBP',
      intent: 'capture',
    }).then(() => {
      var button = paypal.Buttons({
        fundingSource: paypal.FUNDING.PAYPAL,
        createOrder: () => {
          return paypalCheckout.createPayment({
            flow: 'checkout',
            amount: amount,
            currency: 'GBP',
            intent: 'capture'
          });
        },
        onApprove: (data, actions) => {
          return paypalCheckout.tokenizePayment(data)
            .then((payload) => {
              return tokenDisplay.innerHTML = "<pre>" + JSON.stringify(payload, null, 3) + "</pre>";
            })
        },

        onError: (error) => {
          console.error(error);
        },
        onCancel: (data) => {
          console.log('Payment cancelled' + data);
        }
      });

      if (!button.isEligible()) {
        console.log('PayPal is not eligible, button not rendered.');
        return;
      }

      if (button.hasReturned()) {
        button.resume();
      } else {
        button.render("#paypalButton");
      }

    });
  }).catch((error) => {
    console.log('Error loading the PayPal SDK:', error);
  });