import { test, expect } from '@playwright/test';

test('POST /orders create order successfully', async ({ request }) => {

    // arrange
    const userRes = await request.post('/users', {
        data: {
            name: "testUser"
        }
    });

    const user = await userRes.json();

    const productRes = await request.post('/products', {
        data: {
            name: "t-shirt",
            color: "green"
        }
    });

    const product = await productRes.json();


    // act
    const orderRes = await request.post("/orders", {
        data: {
            userId: user.id,
            productId: product.id
        }
    });

    // 
    const order = await orderRes.json();



    // assert

    expect(orderRes.status()).toBe(201);
    
});