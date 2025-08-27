const express = require("express");
const router = express.Router();
const braintree = require("braintree");
const dotenv = require("dotenv").config();

const BT_ENVIRONMENT='Sandbox'
const BT_MERCHANT_ID='bypn97dx556968rz'
const BT_PUBLIC_KEY='3t3hjnq8wwp36rgv'
const BT_PRIVATE_KEY='6ad426bfa05b2f675afb0f955798cfc7'

const gateway = new braintree.BraintreeGateway({
  //Integration Tutorials BT account
  environment: braintree.Environment.Sandbox,
  merchantId: BT_MERCHANT_ID,
  publicKey: BT_PUBLIC_KEY,
  privateKey: BT_PRIVATE_KEY,
});

// Endpoint for access token
router.get("/", (req, res) => {
  gateway.clientToken.generate({})
  .then(response => res.json(response))
})

// Endpoint for transaction capture/settlement
router.post("/", (req, res, next) => {
  const { paymentMethodNonce, amount } = req.body;
  gateway.transaction
    .sale({
      amount: amount,
      paymentMethodNonce: paymentMethodNonce,
      options: {
        submitForSettlement: true,
      }
    }).then(result => {
      res.send(result)});
});

module.exports = router;
