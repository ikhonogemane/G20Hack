import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import { ArrowLeft, CreditCard, Shield, Truck } from "lucide-react";

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const CheckoutForm = ({ amount, productName }: { amount: number; productName: string }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/marketplace?payment=success`,
      },
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
      setIsProcessing(false);
    } else {
      toast({
        title: "Payment Successful",
        description: `Thank you for supporting rural communities by purchasing ${productName}!`,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white p-6 rounded-lg border">
        <h3 className="font-semibold text-lg mb-4 flex items-center">
          <CreditCard className="w-5 h-5 mr-2 text-terracotta" />
          Payment Details
        </h3>
        <PaymentElement />
      </div>
      
      <Button 
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full bg-terracotta hover:bg-terracotta/90 text-white py-3 text-lg font-semibold"
      >
        {isProcessing ? (
          <div className="flex items-center">
            <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2" />
            Processing Payment...
          </div>
        ) : (
          `Complete Purchase - $${amount.toFixed(2)}`
        )}
      </Button>
      
      <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
        <div className="flex items-center">
          <Shield className="w-4 h-4 mr-1" />
          Secure Payment
        </div>
        <div className="flex items-center">
          <Truck className="w-4 h-4 mr-1" />
          Global Shipping
        </div>
      </div>
    </form>
  );
};

export default function Checkout() {
  const [clientSecret, setClientSecret] = useState("");
  const [amount, setAmount] = useState(0);
  const [productName, setProductName] = useState("");
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Get product info from URL params (in a real app, this would be from cart state)
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('productId');
    const testAmount = urlParams.get('amount');
    const testName = urlParams.get('name');
    
    // For demo purposes, set default values
    const purchaseAmount = testAmount ? parseFloat(testAmount) : 45.00;
    const purchaseName = testName || "Hand-woven Silk Scarf";
    
    setAmount(purchaseAmount);
    setProductName(purchaseName);

    // Create PaymentIntent as soon as the page loads
    apiRequest("POST", "/api/create-payment-intent", { amount: purchaseAmount })
      .then((res) => res.json())
      .then((data) => {
        setClientSecret(data.clientSecret);
      })
      .catch((error) => {
        console.error("Error creating payment intent:", error);
      });
  }, []);

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-2xl mx-auto px-4 pt-24">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="animate-spin w-12 h-12 border-4 border-terracotta border-t-transparent rounded-full mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Preparing Checkout</h2>
            <p className="text-gray-600">Please wait while we set up your secure payment...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 pt-24 pb-16">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => setLocation('/marketplace')}
            className="mb-4 text-terracotta hover:text-terracotta/80"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Marketplace
          </Button>
          <h1 className="font-poppins font-bold text-3xl text-gray-900 mb-2">Secure Checkout</h1>
          <p className="text-gray-600">Complete your purchase and support rural entrepreneurs</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-terracotta to-coral rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">R2R</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{productName}</h3>
                    <p className="text-sm text-gray-600">Authentic handcrafted item</p>
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 mt-1">
                      Sustainably Made
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">${amount.toFixed(2)}</p>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${amount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Community Support Fee</span>
                    <span className="text-green-600">$0.00</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-terracotta">${amount.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Impact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-green-700">Your Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-sm text-gray-700">Directly supports 1 rural entrepreneur</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span className="text-sm text-gray-700">Helps preserve traditional crafting techniques</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full" />
                    <span className="text-sm text-gray-700">Contributes to community digital skills training</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Form */}
          <div>
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <CheckoutForm amount={amount} productName={productName} />
            </Elements>
          </div>
        </div>
      </div>
    </div>
  );
}
