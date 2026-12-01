import InputError from '@/components/input-error';
import LoadingButton from '@/components/loading-button';
import Switch from '@/components/switch';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import epsCurrency from '@/data/currency/eps';
import { onHandleChange } from '@/lib/inertia';
import { SharedData } from '@/types/global';
import { useForm, usePage } from '@inertiajs/react';

interface EpsProps {
   payment: Settings<EpsFields>;
}

const Eps = ({ payment }: EpsProps) => {
   const { props } = usePage<SharedData>();
   const { translate } = props;
   const { settings, input, button, common } = translate;
   const { data, setData, post, errors, processing } = useForm({
      ...(payment.fields as EpsFields),
      type: 'eps',
   });

   const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      post(route('settings.payment.update', { id: payment.id }));
   };

   return (
      <Card className="p-4 sm:p-6">
         <div className="mb-6 flex items-center justify-between">
            <div>
               <h2 className="text-xl font-semibold">EPS Settings</h2>
               <p className="text-gray-500">{settings.configure_payment_gateway.replace(':gateway', 'EPS')}</p>
            </div>

            <div className="flex items-center space-x-2">
               <Label htmlFor="status">{data.active ? common.enabled : common.disabled}</Label>
               <Switch id="status" checked={data.active} onCheckedChange={(checked) => setData('active', checked)} />
            </div>
         </div>

         <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
               <div>
                  <Label>{input.currency}</Label>
                  <Select value={data.currency} onValueChange={(value) => setData('currency', value)}>
                     <SelectTrigger>
                        <SelectValue placeholder={input.currency} />
                     </SelectTrigger>
                     <SelectContent>
                        {epsCurrency.map((currency) => (
                           <SelectItem key={currency.value} value={currency.value}>
                              {currency.label} ({currency.value})
                           </SelectItem>
                        ))}
                     </SelectContent>
                  </Select>
                  <InputError message={errors.currency} />
               </div>

               <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">{settings.test_mode}:</span>
                  <Switch id="test_mode" checked={data.test_mode} onCheckedChange={(checked) => setData('test_mode', checked)} />
                  <Label htmlFor="test_mode" className="text-gray-500">
                     {data.test_mode ? settings.using_test_environment : settings.using_live_environment}
                  </Label>
               </div>
            </div>

            <div className="border-b pb-6">
               <h3 className="mb-4 text-lg font-medium">{settings.api_credentials}</h3>
               <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                     <Label>Username</Label>
                     <Input name="username" value={data.username || ''} onChange={(e) => onHandleChange(e, setData)} placeholder="EPS username" />
                     <InputError message={errors.username} />
                  </div>

                  <div>
                     <Label>{input.password}</Label>
                     <Input
                        name="password"
                        type="password"
                        value={data.password || ''}
                        onChange={(e) => onHandleChange(e, setData)}
                        placeholder="EPS password"
                     />
                     <InputError message={errors.password} />
                  </div>

                  <div>
                     <Label>Hash key</Label>
                     <Input
                        name="hashkey"
                        type="password"
                        value={data.hashkey || ''}
                        onChange={(e) => onHandleChange(e, setData)}
                        placeholder="EPS hash key"
                     />
                     <InputError message={errors.hashkey} />
                  </div>

                  <div>
                     <Label>Merchant ID</Label>
                     <Input
                        name="merchant_id"
                        value={data.merchant_id || ''}
                        onChange={(e) => onHandleChange(e, setData)}
                        placeholder="EPS merchant ID"
                     />
                     <InputError message={errors.merchant_id} />
                  </div>

                  <div>
                     <Label>{input.store_id}</Label>
                     <Input name="store_id" value={data.store_id || ''} onChange={(e) => onHandleChange(e, setData)} placeholder={input.store_id_placeholder} />
                     <InputError message={errors.store_id} />
                  </div>

                  <div>
                     <Label>Device type ID</Label>
                     <Input
                        name="device_type_id"
                        type="number"
                        value={data.device_type_id || 1}
                        onChange={(e) => setData('device_type_id', Number(e.target.value))}
                        placeholder="1"
                     />
                     <InputError message={errors.device_type_id} />
                  </div>
               </div>
            </div>

            <LoadingButton loading={processing} type="submit" className="w-full">
               {button.save_changes}
            </LoadingButton>
         </form>
      </Card>
   );
};

export default Eps;
