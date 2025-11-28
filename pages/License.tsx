
import React from 'react';
import { Check, X, Shield, Info, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const License: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-10 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="flex items-center text-slate-500 hover:text-indigo-600 mb-8 transition-colors w-fit">
          <ArrowLeft size={20} className="mr-2" /> Back to Home
        </Link>

        <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-indigo-600">
              <Shield size={32} />
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">License Agreement</h1>
            <p className="text-slate-600 text-lg leading-relaxed max-w-2xl mx-auto">
              When you purchase or free download a Theme from TemplateNest, you are granted a license to use that product. 
              All products can be used for personal & commercial purposes.
            </p>
          </div>

          {/* Free Themes */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">Free Themes</h2>
            <div className="prose prose-slate max-w-none text-slate-600">
              <p className="mb-4">
                All themes published on TemplateNest can be used for free. You can use them for commercial and non-commercial purposes. 
                You can use them to make a website for your clients and get paid.
              </p>
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-6 flex gap-4 items-start">
                <Info className="text-blue-600 flex-shrink-0 mt-1" size={20} />
                <div className="text-sm text-blue-900">
                  <strong>Attribution Note:</strong> Template authors have different licensing regarding attribution link removal. 
                  Some authors require you to keep the attribution link in the footer, others not. Please see the corresponding template author license on their website for this purpose.
                </div>
              </div>
              <p>
                This license does not include the right to compile themes from TemplateNest to replicate a similar or competing service, 
                and to use the themes in derivative themes or “generators.”
              </p>
            </div>
          </section>

          {/* Premium Themes */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 pb-2 border-b border-slate-100">Premium Themes</h2>
            
            {/* Summary Table */}
            <h3 className="text-lg font-bold text-slate-800 mb-6">License Summary</h3>
            <div className="overflow-x-auto mb-12 bg-white border border-slate-200 rounded-xl">
              <table className="w-full text-sm text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-4 font-bold text-slate-700 w-1/3">Usage Rights</th>
                    <th className="p-4 font-bold text-slate-700 text-center w-1/5 bg-slate-100/50">Standard &<br/>Standard Plus</th>
                    <th className="p-4 font-bold text-slate-700 text-center w-1/5">Multisite</th>
                    <th className="p-4 font-bold text-slate-700 text-center w-1/5 bg-slate-100/50">Extended &<br/>Extended Plus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-4 text-slate-600 font-medium">Number of end products</td>
                    <td className="p-4 text-center font-bold text-slate-800 bg-slate-50/50">1</td>
                    <td className="p-4 text-center font-bold text-slate-800">Unlimited</td>
                    <td className="p-4 text-center font-bold text-slate-800 bg-slate-50/50">1</td>
                  </tr>
                  <tr>
                    <td className="p-4 text-slate-600">Use for personal or a client</td>
                    <td className="p-4 text-center bg-slate-50/50"><Check className="mx-auto text-green-500" size={18} /></td>
                    <td className="p-4 text-center"><Check className="mx-auto text-green-500" size={18} /></td>
                    <td className="p-4 text-center bg-slate-50/50"><Check className="mx-auto text-green-500" size={18} /></td>
                  </tr>
                  <tr>
                    <td className="p-4 text-slate-600">
                      Use in a free end product <br/>
                      <span className="text-xs text-slate-400 font-normal">(Can have multiple users)</span>
                    </td>
                    <td className="p-4 text-center bg-slate-50/50"><Check className="mx-auto text-green-500" size={18} /></td>
                    <td className="p-4 text-center"><Check className="mx-auto text-green-500" size={18} /></td>
                    <td className="p-4 text-center bg-slate-50/50"><Check className="mx-auto text-green-500" size={18} /></td>
                  </tr>
                  <tr>
                    <td className="p-4 text-slate-600">
                      Use in an end product that is "sold" <br/>
                      <span className="text-xs text-slate-400 font-normal">(Can have multiple paying users)</span>
                    </td>
                    <td className="p-4 text-center bg-slate-50/50"><X className="mx-auto text-slate-300" size={18} /></td>
                    <td className="p-4 text-center"><X className="mx-auto text-slate-300" size={18} /></td>
                    <td className="p-4 text-center bg-slate-50/50"><Check className="mx-auto text-green-500" size={18} /></td>
                  </tr>
                  <tr>
                    <td className="p-4 text-slate-600">Use in derivative themes or "generators"</td>
                    <td className="p-4 text-center bg-slate-50/50"><X className="mx-auto text-slate-300" size={18} /></td>
                    <td className="p-4 text-center"><X className="mx-auto text-slate-300" size={18} /></td>
                    <td className="p-4 text-center bg-slate-50/50"><X className="mx-auto text-slate-300" size={18} /></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Standard License Details */}
            <div className="mb-12 scroll-mt-24" id="standard">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-indigo-100 rounded text-indigo-700"><Shield size={24} /></div>
                <h3 className="text-xl font-bold text-slate-900">Standard License</h3>
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                The Standard License provides you the non-exclusive right to use the Theme you bought. 
                You are legally permitted to use the Item to build <strong>one End Product</strong> for yourself or for a client (a “single application”), and the End Product can be distributed for free.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-800 mb-4 flex items-center gap-2 uppercase text-xs tracking-wider">
                    <Check size={16} /> You Can
                  </h4>
                  <ul className="space-y-3 text-sm text-green-900">
                    <li className="flex gap-2"><span className="font-bold">•</span> Build one End Product for a client, transfer that End Product to them, and charge them for your services. The license is then passed to the client.</li>
                    <li className="flex gap-2"><span className="font-bold">•</span> Create duplicates of the single End Product as long as it is distributed for free.</li>
                    <li className="flex gap-2"><span className="font-bold">•</span> Modify or combine the Theme with other works to create a copy. This license applies to the outcome.</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-800 mb-4 flex items-center gap-2 uppercase text-xs tracking-wider">
                    <X size={16} /> You Cannot
                  </h4>
                  <ul className="space-y-3 text-sm text-red-900">
                    <li className="flex gap-2"><span className="font-bold">•</span> Sell the End Product to multiple clients.</li>
                    <li className="flex gap-2"><span className="font-bold">•</span> Redistribute the source code of the Theme, modified or not.</li>
                    <li className="flex gap-2"><span className="font-bold">•</span> Use in applications like “build it yourself” or “theme generators.”</li>
                    <li className="flex gap-2"><span className="font-bold">•</span> Permit the final user to access the Theme’s source separately from the End Product.</li>
                  </ul>
                </div>
              </div>
              <div className="bg-slate-100 p-4 rounded-lg text-sm text-slate-700 mb-4">
                <strong>Standard Plus License:</strong> Includes all the Standard License features, plus exclusive Figma resources!
              </div>
            </div>

            {/* Multisite License Details */}
            <div className="mb-12 scroll-mt-24" id="multisite">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-100 rounded text-purple-700"><Shield size={24} /></div>
                <h3 className="text-xl font-bold text-slate-900">Multisite License</h3>
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                The Multisite License grants you a universal right to use the Theme you purchased.
                You are authorized to use the Item to create <strong>unlimited End Products</strong> for yourself or multiple clients; the End Products can also be distributed for Free.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-800 mb-4 flex items-center gap-2 uppercase text-xs tracking-wider">
                    <Check size={16} /> You Can
                  </h4>
                  <ul className="space-y-3 text-sm text-green-900">
                    <li className="flex gap-2"><span className="font-bold">•</span> Create as many End Products as needed, transfer that to your clients, and charge them for your services.</li>
                    <li className="flex gap-2"><span className="font-bold">•</span> Make an unlimited number of copies of a single End Product as long as it is distributed for free.</li>
                    <li className="flex gap-2"><span className="font-bold">•</span> Modify or combine the Theme with other works to create a derivative.</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-800 mb-4 flex items-center gap-2 uppercase text-xs tracking-wider">
                    <X size={16} /> You Cannot
                  </h4>
                  <ul className="space-y-3 text-sm text-red-900">
                    <li className="flex gap-2"><span className="font-bold">•</span> Sell the End Product to anyone other than the clients.</li>
                    <li className="flex gap-2"><span className="font-bold">•</span> Hand out the Theme’s source, modified or not.</li>
                    <li className="flex gap-2"><span className="font-bold">•</span> Use the Theme in “theme generators.”</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Extended License Details */}
            <div className="mb-12 scroll-mt-24" id="extended">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-amber-100 rounded text-amber-700"><Shield size={24} /></div>
                <h3 className="text-xl font-bold text-slate-900">Extended License</h3>
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                The Extended License gives you a non-exclusive right to use the Theme you have bought.
                You are licensed to use the Item and create a single End Product for yourself or for a client (a “single application”), and the End Product can be <strong>sold</strong> or distributed for free.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-800 mb-4 flex items-center gap-2 uppercase text-xs tracking-wider">
                    <Check size={16} /> You Can
                  </h4>
                  <ul className="space-y-3 text-sm text-green-900">
                    <li className="flex gap-2"><span className="font-bold">•</span> Create one End Product for a client, hand it to them, and charge them for your services.</li>
                    <li className="flex gap-2"><span className="font-bold">•</span> Sell and create an unlimited number of versions of the single End Product.</li>
                    <li className="flex gap-2"><span className="font-bold">•</span> Modify or incorporate the Theme with other works to create a derivative work.</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-800 mb-4 flex items-center gap-2 uppercase text-xs tracking-wider">
                    <X size={16} /> You Cannot
                  </h4>
                  <ul className="space-y-3 text-sm text-red-900">
                    <li className="flex gap-2"><span className="font-bold">•</span> Use the Theme to create multiple distinct End Products.</li>
                    <li className="flex gap-2"><span className="font-bold">•</span> Re-distribute the Theme’s source code.</li>
                    <li className="flex gap-2"><span className="font-bold">•</span> Use the Theme in any application allowing an End User to customize the Theme.</li>
                  </ul>
                </div>
              </div>
              <div className="bg-slate-100 p-4 rounded-lg text-sm text-slate-700">
                <strong>Extended Plus License:</strong> Includes all the Extended License features, plus exclusive Figma resources!
              </div>
            </div>

            {/* Breach Warning */}
            <div className="bg-red-50 border border-red-100 p-6 rounded-xl text-center">
              <p className="text-red-800 text-sm">
                <strong>Important:</strong> Breach of any clause of these licenses will result in license termination and losing the right to distribute the End Product until the Theme is completely removed from the End Product.
              </p>
            </div>

          </section>
        </div>
      </div>
    </div>
  );
};

export default License;
