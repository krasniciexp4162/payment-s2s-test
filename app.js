const express = require('express');
const app = express();
const path = require('path');
const axios = require('axios');
const bodyParser = require("body-parser");
const port = 3001; // You can change this to your preferred port


var PublicRestApi = require('Wpayments').default;

PublicRestApi.ApiClient.instance.basePath = "https://gate.vialet.eu/api/v1";
PublicRestApi.ApiClient.instance.token = "OyB1H8RhSPEEDIBXKIy_2Al86KcoZ4IChisRJLgdQOxfP9PmoFnX74KUjwyUqkd8ZBrTcWK0lxaaXjU_XoEbUg=="

const apiInstance = new PublicRestApi.PaymentApi();
const brandId = "d47e38b7-3e68-4cdc-a5e1-f4e6b77c7f3d";
const callback = (error, data, response) => {
  if (error) {
    console.error(error);
    console.log(error.response.request._data);
  } else {
    console.log('API called successfully. Returned data:');
    console.log(data);
    console.log(response.request.method);
  }
}
const createPurchase = () => {
	const client = new PublicRestApi.ClientDetails("test@test.com");
    const product = new PublicRestApi.Product("Test", 100);
    const details = new PublicRestApi.PurchaseDetails([product]);
    const purchase = new PublicRestApi.Purchase();
    purchase.brand_id = brandId;
    purchase.client = client;
    purchase.purchase = details;
    purchase.success_callback = "https://paymenthub.uk/api/payment/callbackVialet";
    purchase.success_redirect = "https://paymenthub.uk";
    purchase.failure_redirect = "https://paymenthub.uk";
    apiInstance.purchasesCreate(purchase, (error, data, response) => {
      if (error) {
        console.error(error);
        console.log(error.response.request._data);
      } else {
        console.log('createPurchase called successfully. Returned data:');
        console.log(data.id, data.checkout_url);
        res.redirect(data.checkout_url);

      }
    })
}

const getPurchase = () => {
	apiInstance.purchasesRead("purchase_id", callback);
}

const getPaymentMethods = () => {
	apiInstance.paymentMethods(brandId, "EUR", {}, callback);
}

const cancelPurchase = () => {
    apiInstance.purchasesCancel("purchase_id", callback)
}

const releasePurchase = () => {
    apiInstance.purchasesRelease("purchase_id", callback)
}

const capturePurchase = () => {
    apiInstance.purchasesCapture("purchase_id", 100, callback);
}

const refundPurchase = () => {
    apiInstance.purchasesRefund("purchase_id", 100, callback);
}

const chargePurchase = () => {
    apiInstance.purchasesCharge("purchase_id", "recurring_token", callback);
}

const deleteRecurringToken = () => {
    apiInstance.purchasesDeleteRecurringToken("purchase_id", callback);
}

const verify = () => {
	const content = "Hello, World!";
    const signature = "L+cg9pd9YyoMBYPUoS1/8FFV6pVGscHWGtP5PqqTDejGYlBYndGxoeM7TgZHBa1YLjwj7eyWAwSZYg3AwEFOucg4ya53w8D188rl3u5iaFGtM2FTLcMb1KwesfRoB6tdyKBphERrXp0X6vqg1yzO7zAlnrcKMC6O59IPrUescrJdGiB071f55UJk2zPtNZ5jkjZ3MqiOv8qcBMVaPWVMZBeXC+Jz5RnZmmH0kktqazpTUhfb2Dtv2kbrdRq/ZaZMVerZWwfJyjle2Si2o2s68x9ImZxHkgRgDmuUcAJDqG3Uj9JUFr9JwwSbhQFo9xHAr7/GpEVrcdifqwdZVG6QkQ==";
    const publicKey = '-----BEGIN CERTIFICATE-----\n' +
            'MIIDazCCAlOgAwIBAgIUbZOpp8FbIaCbUvLPGF8tj7NIxzEwDQYJKoZIhvcNAQEL\n' +
            'BQAwRTELMAkGA1UEBhMCQVUxEzARBgNVBAgMClNvbWUtU3RhdGUxITAfBgNVBAoM\n' +
            'GEludGVybmV0IFdpZGdpdHMgUHR5IEx0ZDAeFw0yMDEwMDUwNjM3NTBaFw0zMDEw\n' +
            'MDMwNjM3NTBaMEUxCzAJBgNVBAYTAkFVMRMwEQYDVQQIDApTb21lLVN0YXRlMSEw\n' +
            'HwYDVQQKDBhJbnRlcm5ldCBXaWRnaXRzIFB0eSBMdGQwggEiMA0GCSqGSIb3DQEB\n' +
            'AQUAA4IBDwAwggEKAoIBAQDYsm7qcdWAR/v6YJbectxKGq2889XhSz4tCRBgAZ6h\n' +
            'TokvmIwz7I8Fi2lG4LxSHva6RcLxO0+DEi5eLzDPx01MNOhqmF0BA9jliaUaBrYy\n' +
            'oYZuaDwbrpUG8jfgFI7AE8kYEAhAPf5jLysNoS7VOBd7mVdpIUecw7K0fbU+ho+L\n' +
            'rvwVsnh5lpjzTlCct042baP9RbB3NTQuZZVrEa/0FKEWJ1XwY69k1JnbyHZIlk3S\n' +
            'BPq4hhzpLCVDoY9bsOoJLQeKiQaFEo2wJIf4DxrCcNkIpfVtGno4+GOYl/D+cKG5\n' +
            'CLR41WDm30I7wq3zQ86mBOzg4iWHZr+PRfm9DGk1dc6LAgMBAAGjUzBRMB0GA1Ud\n' +
            'DgQWBBQRKOTGoF8saoaMkfs2hDjwWG82bTAfBgNVHSMEGDAWgBQRKOTGoF8saoaM\n' +
            'kfs2hDjwWG82bTAPBgNVHRMBAf8EBTADAQH/MA0GCSqGSIb3DQEBCwUAA4IBAQBU\n' +
            'U9J4CRwLK/87G5LRXsJgGlr82RuJRibO4+bfHQ1kj/27ysJ92LGb80QEAixS8eBf\n' +
            '8FJz/fUV/dTRJSZNFM8fzUTTiEc3kiju6eoLtfzrIxSO9TyKgEYefPfQkguRbYr9\n' +
            'BXHDz535xvyyNGTnngxUxd+VWI6NQgSjJpwTrVzqkD5uMFIkcsaGmKvC9EHbpZyo\n' +
            'WfFymHCO92HwAz5oh52m5+tLqvq9NZ1+QISk5sfjhVyZpC8T4bGObxf7IIh8rcE1\n' +
            '7LavQ4sT/0OnbbBFS3V1vwuYBoF7ELdzssMlx351LbIyimJO1Z1p1sxJcZKnHLOH\n' +
            'XUIfnLFzPxx/6UdKdVIK\n' +
            '-----END CERTIFICATE-----';
    const result = apiInstance.verify(content, Buffer.from(signature, 'base64'), publicKey);
    console.log(result)
}



app.use(bodyParser.urlencoded({ extended: false }));
// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

// Define a route
app.get('/', (req, res) => {
    res.render('index', { title: 'Express EJS Project' });
});

app.get('/test/vialet', (req, res) => {
  const client = new PublicRestApi.ClientDetails("test@test.com");
  const product = new PublicRestApi.Product("Test", 100);
  const details = new PublicRestApi.PurchaseDetails([product]);
  const purchase = new PublicRestApi.Purchase();
  purchase.brand_id = brandId;
  purchase.client = client;
  purchase.purchase = details;
  purchase.success_callback = "https://paymenthub.uk/api/payment/callbackVialet";
  purchase.success_redirect = "https://paymenthub.uk";
  purchase.failure_redirect = "https://paymenthub.uk";
  apiInstance.purchasesCreate(purchase, (error, data, response) => {
    if (error) {
      console.error(error);
      console.log(error.response.request._data);
    } else {
      console.log('createPurchase called successfully. Returned data:');
      console.log(data.id, data.checkout_url);
      res.redirect(data.checkout_url);

    }
  })
});


app.get('/test/3d/initialize', async (req, res) => {
 
  const res3d = await axios.post('https://digitpay.co.uk/api/payment/3d/initialize', {
    "mid": "merchant1",
    "firstName": "Test",
    "lastName": "User",
    "email": "merchant1@paymenthub.com",
    "phone": "+37126345934",
    "address": "Test address",
    "city": "London",
    "state": "London",
    "country": "GBR",
    "zipCode": "1234567",
    "amount": "1",
    "currency": "USD",
    "cardType": "VISA",
    "cardName": "Test User",
    "cardNumber": "5123450000000008",
    "cardCVV": "100",
    "cardExpYear": "39",
    "cardExpMonth": "01",
    "orderId": "LV07ER4RRKC4",
    "orderDetail": "Test payment",
    "clientIp": "35.195.77.158",
    "redirectUrl": "http://localhost:3001/test/3d/pay",
    "callbackUrl": "http://localhost:3001/test/3d/callback",
  }, {
    headers: {
      'x-api-key': '302665331982f738806caa78d75830713f1df9b9bf4cd11365fe3ab3137ba66d',
      'Content-Type': 'application/json'
    }
  }).then(response => response.data);
  
  console.log('res3d', res3d, res3d.result.authentication.redirect.html);

  if (res3d.status !== 'success') {
    return res.status(200).json(res3d);
  }

  return res.render('test_3d_initialize.ejs', {
    content: res3d.result.authentication.redirect.html
  });
});

app.get('/test/charge', async (req, res) => {
  const res3d = await axios.post('https://digitpay.co.uk/api/payment/callback_trxpay', {
    "mid": "merchant1",
    "firstName": "John",
    "lastName": "Smith",
    "email": "john.smith@gmail.com",
    "phone": "+12063582043",
    "address": "100 Main st",
    "city": "Seattle",
    "state": "sharjah",
    "country": "AE",
    "zipCode": "98102",
    "amount": "5.00",
    "currency": "EUR",
    "cardType": "VISA",
    "cardName": "John Doe",
    "cardNumber": "4444444444444448",
    "cardCVV": "111",
    "cardExpYear": "2099",
    "cardExpMonth": "12",
    "orderId": "LV07ER4RRKC4",
    "orderDetail": "Test Order Description",
    "clientIp": "65.153.12.232",
    "redirectUrl": "http://localhost:3001/",
    "callbackUrl": "http://localhost:3001/test/3d/callback",
  }, {
    headers: {
      'x-api-key': '0701050dde1b146e99fb3705fef896bb217b6c40cc87b5ea8f670d26d7d91c52',
      'Content-Type': 'application/json'
    }
  }).then(response => response.data);

  console.log(res3d);

  if (res3d.link) {
    res.send(res3d.link)
  } else {
    res.json(res3d);
  }

});

app.post('/test/3d/pay', async (req, res) => {
  const data = req.body;
  let context = {};

  if (data.result !== 'SUCCESS' || data['response.gatewayRecommendation'] !== 'PROCEED') {
    context = { status: 'failed' };
  } else {

    const res3d = await axios.post('https://digitpay.co.uk/api/payment/3d/pay', {
      mid: "merchant1",
      order_id: data['order.id']
    }, {
      headers: {
        'x-api-key': '302665331982f738806caa78d75830713f1df9b9bf4cd11365fe3ab3137ba66d',
        'Content-Type': 'application/json'
      }
    }).then(response => response.data);
    console.log('res3d', res3d)
    context = { status: res3d.status, result: res3d.result };
  }
  return res.render('test_3d_pay_complete.ejs', context);
});

app.post('/test/3d/callback', async (req, res) => {
  console.log(req.body);
  res.end();
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});