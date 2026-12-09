import { Renderer } from '@/components/rich-editor';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
   DialogTrigger,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import LandingLayout from '@/layouts/landing';
import { systemCurrency } from '@/lib/utils';
import payments from '@/routes/payments';
import { store as storeProductOrder } from '@/routes/product-orders';
import { shop, read } from '@/routes/products';
import productFiles from '@/routes/products/files';
import { Link, router, usePage } from '@inertiajs/react';
import { BookOpen, Star, Download, ShoppingBag } from 'lucide-react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import ProductWishlistHandler from '../../components/wishlist-handler';
import Reviews from './partials/reviews';

const Show = () => {
   const { props } = usePage<ProductDetailsProps>();
   const { product, order, wishlists, auth, has_sample } = props;
   const { amount } = systemCurrency(props.system.fields['selling_currency']);
   const [activeImage, setActiveImage] = useState(
      product.thumbnail || product.images?.[0]?.url,
   );

   const isPhysical = product.type === 'physical';
   const [quantity, setQuantity] = useState(1);
   const maxQuantity = product.unlimited_inventory
      ? 100
      : Math.max(1, Math.min(100, product.inventory ?? 1));

   const outOfStock =
      !product.unlimited_inventory &&
      typeof product.inventory === 'number' &&
      product.inventory <= 0;

   return (
      <div className="container py-6">
         <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href={shop.url()}>Store</Link>
            {product.product_category && (
               <>
                  <span>/</span>
                  <span>{product.product_category.title}</span>
               </>
            )}
         </div>

         <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
               <div className="relative h-[380px] overflow-hidden rounded-xl bg-muted">
                  <img
                     src={activeImage || '/assets/images/blank-image.jpg'}
                     alt={product.title}
                     className="h-full w-full object-cover"
                  />
               </div>
               {product.images && product.images.length > 0 && (
                  <div className="mt-3 flex gap-2 overflow-x-auto">
                     {[
                        ...(product.thumbnail
                           ? [{ id: 0, url: product.thumbnail }]
                           : []),
                        ...product.images,
                     ].map((image) => (
                        <button
                           key={image.id}
                           type="button"
                           onClick={() => setActiveImage(image.url)}
                           className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border"
                        >
                           <img
                              src={image.url}
                              alt=""
                              className="h-full w-full object-cover"
                           />
                        </button>
                     ))}
                  </div>
               )}
            </div>

            <div>
               <h1 className="text-2xl font-bold md:text-3xl">
                  {product.title}
               </h1>

               <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                     <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                     {product.average_rating
                        ? Number(product.average_rating).toFixed(2)
                        : '0.00'}{' '}
                     ({product.reviews_count || 0})
                  </span>
                  <span>by {product.instructor?.user?.name}</span>
                  <span>{product.orders_count || 0} Sales</span>
               </div>

               <p className="mt-4 text-muted-foreground">{product.summary}</p>

               <div className="mt-4 flex items-center gap-3">
                  {product.pricing_type === 'free' ? (
                     <span className="text-2xl font-bold">Free</span>
                  ) : product.discount ? (
                     <>
                        <span className="text-2xl font-bold">
                           {amount(product.discount_price as number)}
                        </span>
                        <span className="text-lg text-muted-foreground line-through">
                           {amount(product.price as number)}
                        </span>
                     </>
                  ) : (
                     <span className="text-2xl font-bold">
                        {amount(product.price as number)}
                     </span>
                  )}
               </div>

               {isPhysical && (
                  <div className="mt-3 space-y-1 text-sm">
                     {Number(product.delivery_fee) > 0 ? (
                        <p className="text-muted-foreground">
                           + {amount(Number(product.delivery_fee))} delivery fee
                        </p>
                     ) : (
                        <p className="text-emerald-600">Free delivery</p>
                     )}
                     {outOfStock ? (
                        <p className="font-medium text-red-600">Out of stock</p>
                     ) : (
                        !product.unlimited_inventory &&
                        typeof product.inventory === 'number' && (
                           <p
                              className={
                                 product.inventory <= 5
                                    ? 'font-medium text-amber-600'
                                    : 'text-muted-foreground'
                              }
                           >
                              {product.inventory <= 5
                                 ? `Only ${product.inventory} left`
                                 : 'In stock'}
                           </p>
                        )
                     )}
                  </div>
               )}

               <Separator className="my-4" />

               {isPhysical && auth.user && !outOfStock && (
                  <div className="mb-4 flex items-center gap-3">
                     <label htmlFor="quantity" className="text-sm font-medium">
                        Quantity
                     </label>
                     <input
                        id="quantity"
                        type="number"
                        min={1}
                        max={maxQuantity}
                        value={quantity}
                        onChange={(e) =>
                           setQuantity(
                              Math.min(
                                 maxQuantity,
                                 Math.max(1, Number(e.target.value) || 1),
                              ),
                           )
                        }
                        className="h-10 w-24 rounded-md border bg-background px-3"
                     />
                  </div>
               )}

               {order ? (
                  <div className="space-y-3">
                     <div className="rounded-lg border border-emerald-500 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
                        You own this product
                     </div>

                     {product.files && product.files.length > 0 ? (
                        <div className="space-y-2">
                           {product.files.map((file) => (
                              <a
                                 key={file.id}
                                 href={productFiles.download.url({
                                    product: product.id,
                                    media: file.id,
                                 })}
                                 className="flex items-center justify-between rounded-lg border px-4 py-2 hover:bg-muted/50"
                              >
                                 <span className="text-sm font-medium">
                                    {file.name}
                                 </span>
                                 <Download className="h-4 w-4 text-muted-foreground" />
                              </a>
                           ))}
                        </div>
                     ) : (
                        <p className="text-sm text-muted-foreground">
                           No downloadable files yet.
                        </p>
                     )}
                  </div>
               ) : (
                  <div className="flex gap-3">
                     {auth.user ? (
                        product.pricing_type === 'free' ? (
                           <Button
                              size="lg"
                              disabled={outOfStock}
                              onClick={() =>
                                 router.post(storeProductOrder(), {
                                    product_id: product.id,
                                 })
                              }
                           >
                              <ShoppingBag className="mr-2 h-4 w-4" />
                              {outOfStock ? 'Out of Stock' : 'Get for Free'}
                           </Button>
                        ) : (
                           <Button asChild size="lg" disabled={outOfStock}>
                              <a
                                 href={payments.index.url(
                                    {
                                       from: 'web',
                                       item: 'product',
                                       id: product.id,
                                    },
                                    isPhysical ? { query: { quantity } } : {},
                                 )}
                              >
                                 <ShoppingBag className="mr-2 h-4 w-4" />
                                 {outOfStock ? 'Out of Stock' : 'Buy Now'}
                              </a>
                           </Button>
                        )
                     ) : (
                        <Button asChild size="lg">
                           <Link href="/login">Login to Purchase</Link>
                        </Button>
                     )}

                     {has_sample && (
                        <Dialog>
                           <DialogTrigger asChild>
                              <Button variant="outline" size="lg">
                                 <BookOpen className="mr-2 h-4 w-4" />
                                 Read sample
                              </Button>
                           </DialogTrigger>
                           <DialogContent className="flex h-[85vh] max-w-4xl flex-col overflow-hidden p-0">
                              <DialogHeader className="border-b px-4 py-3">
                                 <DialogTitle className="pr-8 text-base">
                                    {product.title} — Sample
                                 </DialogTitle>
                              </DialogHeader>
                              <iframe
                                 src={read.url(
                                    { product: product.id },
                                    { query: { embed: 1 } },
                                 )}
                                 className="h-full w-full flex-1 border-0"
                                 title={`${product.title} sample`}
                              />
                           </DialogContent>
                        </Dialog>
                     )}

                     <ProductWishlistHandler
                        product={product}
                        wishlists={wishlists}
                     />
                  </div>
               )}
            </div>
         </div>

         <Card className="mt-10 p-4 md:p-6">
            <Tabs defaultValue="description">
               <TabsList className="w-full justify-start overflow-x-auto">
                  <TabsTrigger value="description" className="cursor-pointer">
                     Description
                  </TabsTrigger>
                  <TabsTrigger
                     value="specifications"
                     className="cursor-pointer"
                  >
                     Specifications
                  </TabsTrigger>
                  <TabsTrigger value="faq" className="cursor-pointer">
                     FAQ
                  </TabsTrigger>
                  <TabsTrigger value="reviews" className="cursor-pointer">
                     Reviews
                  </TabsTrigger>
                  <TabsTrigger value="seller" className="cursor-pointer">
                     Seller
                  </TabsTrigger>
               </TabsList>

               <TabsContent value="description" className="pt-6">
                  {product.description ? (
                     <Renderer value={product.description} />
                  ) : (
                     <p className="text-muted-foreground">
                        No description provided.
                     </p>
                  )}
               </TabsContent>

               <TabsContent value="specifications" className="pt-6">
                  {product.specifications &&
                  product.specifications.length > 0 ? (
                     <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {product.specifications.map((spec) => (
                           <div
                              key={spec.id}
                              className="flex justify-between rounded-lg border px-4 py-2"
                           >
                              <span className="text-muted-foreground">
                                 {spec.title}
                              </span>
                              <span className="font-medium">{spec.value}</span>
                           </div>
                        ))}
                     </div>
                  ) : (
                     <p className="text-muted-foreground">
                        No specifications provided.
                     </p>
                  )}
               </TabsContent>

               <TabsContent value="faq" className="pt-6">
                  {product.faqs && product.faqs.length > 0 ? (
                     <div className="space-y-4">
                        {product.faqs.map((faq) => (
                           <div key={faq.id}>
                              <p className="font-medium">{faq.question}</p>
                              <p className="mt-1 text-sm text-muted-foreground">
                                 {faq.answer}
                              </p>
                           </div>
                        ))}
                     </div>
                  ) : (
                     <p className="text-muted-foreground">No FAQs added yet.</p>
                  )}
               </TabsContent>

               <TabsContent value="reviews" className="pt-6">
                  <Reviews />
               </TabsContent>

               <TabsContent value="seller" className="pt-6">
                  <div className="flex items-center gap-4">
                     <img
                        src={
                           product.instructor?.user?.photo ||
                           '/assets/images/blank-image.jpg'
                        }
                        alt={product.instructor?.user?.name}
                        className="h-16 w-16 rounded-full object-cover"
                     />
                     <div>
                        <p className="text-lg font-semibold">
                           {product.instructor?.user?.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                           {product.instructor?.user?.email}
                        </p>
                     </div>
                  </div>
               </TabsContent>
            </Tabs>
         </Card>
      </div>
   );
};

Show.layout = (page: ReactNode) => <LandingLayout>{page}</LandingLayout>;

export default Show;
