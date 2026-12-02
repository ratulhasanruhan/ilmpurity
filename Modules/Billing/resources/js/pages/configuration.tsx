import Breadcrumbs from '@/components/breadcrumbs';
import Tabs from '@/components/tabs';
import { Badge } from '@/components/ui/badge';
import { TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DashboardLayout from '@/layouts/dashboard/layout';
import { getQueryParams } from '@/lib/route';
import { index } from '@/routes/payment-gateways';
import { router, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import Mollie from '@/billing/components/mollie';
import Offline from '@/billing/components/offline';
import Paypal from '@/billing/components/paypal';
import Paystack from '@/billing/components/paystack';
import Razorpay from '@/billing/components/razorpay';
import SSLCommerz from '@/billing/components/sslcommerz';
import Stripe from '@/billing/components/stripe';
import Bkash from '../components/bkash';
import Braintree from '../components/braintree';
import Eps from '../components/eps';
import Flutterwave from '../components/flutterwave';
import JazzCash from '../components/jazzcash';
import Mercadopago from '../components/mercadopago';
import Payhere from '../components/payhere';
import Paytabs from '../components/paytabs';
import Payu from '../components/payu';
import Toyyibpay from '../components/toyyibpay';
import Xendit from '../components/xendit';

interface Props {
   payments: Settings<
      | PaypalFields
      | StripeFields
      | MollieFields
      | PaystackFields
      | RazorpayFields
      | any
   >[];
}

const Payment = ({ payments }: Props) => {
   const page = usePage<SharedData>();
   const params = getQueryParams(page.url);
   const { common } = page.props.translate;

   const tabs = payments.map((payment) => {
      let Component;
      let logo: string | undefined;

      switch (payment.sub_type) {
         case 'paypal':
            Component = Paypal;
            logo = '/assets/payment/paypal.png';
            break;

         case 'stripe':
            Component = Stripe;
            logo = '/assets/payment/stripe.png';
            break;

         case 'mollie':
            Component = Mollie;
            logo = '/assets/payment/mollie.png';
            break;

         case 'paystack':
            Component = Paystack;
            logo = '/assets/payment/paystack.png';
            break;

         case 'sslcommerz':
            Component = SSLCommerz;
            logo = '/assets/payment/sslcommerz.png';
            break;

         case 'razorpay':
            Component = Razorpay;
            logo = '/assets/payment/razorpay.png';
            break;

         case 'offline':
            Component = Offline;
            logo = '/assets/payment/offline.svg';
            break;

         case 'flutterwave':
            Component = Flutterwave;
            logo = '/assets/payment/flutterwave.svg';
            break;

         case 'xendit':
            Component = Xendit;
            logo = '/assets/payment/xendit.svg';
            break;

         case 'bkash':
            Component = Bkash;
            logo = '/assets/payment/bkash.svg';
            break;

         case 'jazzcash':
            Component = JazzCash;
            logo = '/assets/payment/jazzcash.svg';
            break;

         case 'payhere':
            Component = Payhere;
            logo = '/assets/payment/payhere.png';
            break;

         case 'toyyibpay':
            Component = Toyyibpay;
            logo = '/assets/payment/toyyibpay.svg';
            break;

         case 'paytabs':
            Component = Paytabs;
            logo = '/assets/payment/paytabs.svg';
            break;

         case 'mercadopago':
            Component = Mercadopago;
            logo = '/assets/payment/mercadopago.png';
            break;

         case 'payu':
            Component = Payu;
            logo = '/assets/payment/payu.svg';
            break;

         case 'braintree':
            Component = Braintree;
            logo = '/assets/payment/braintree.png';
            break;

         case 'eps':
            Component = Eps;
            logo = '/assets/payment/eps.png';
            break;

         default:
            Component = null;
            break;
      }

      return {
         ...payment,
         Component,
         logo,
      };
   });

   return (
      <>
         <Breadcrumbs
            title="Payment Gateways"
            breadcrumbs={[
               { title: 'Dashboard', href: '/dashboard' },
               { title: 'Payment Gateways' },
            ]}
            className="mb-4"
         />

         <Tabs
            value={params['tab'] ?? tabs[0].sub_type}
            className="grid grid-rows-1 gap-5 md:grid-cols-4"
         >
            <div>
               <TabsList className="horizontal-tabs-list">
                  {tabs.map(
                     ({ id, title, sub_type, Component, logo, fields }) => {
                        if (!Component) {
                           return null;
                        }

                        return (
                           <TabsTrigger
                              key={id}
                              value={sub_type}
                              className="horizontal-tabs-trigger"
                              onClick={() =>
                                 router.get(index(), { tab: sub_type })
                              }
                           >
                              <div className="flex w-full items-center justify-between gap-2">
                                 <div className="flex items-center gap-2">
                                    {logo && (
                                       <img
                                          src={logo}
                                          alt={title}
                                          className="w-8 shrink-0 object-contain"
                                       />
                                    )}
                                    <span>{title.split(' ').shift()}</span>
                                 </div>

                                 {fields.active && (
                                    <Badge
                                       variant="default"
                                       className="shrink-0"
                                    >
                                       {common.enabled}
                                    </Badge>
                                 )}
                              </div>
                           </TabsTrigger>
                        );
                     },
                  )}
               </TabsList>
            </div>

            <div className="md:col-span-3">
               {tabs.map((payment) => (
                  <TabsContent
                     key={payment.id}
                     value={payment.sub_type}
                     className="m-0"
                  >
                     <payment.Component payment={payment} type="payment" />
                  </TabsContent>
               ))}
            </div>
         </Tabs>
      </>
   );
};

Payment.layout = (page: ReactNode) => <DashboardLayout children={page} />;

export default Payment;
