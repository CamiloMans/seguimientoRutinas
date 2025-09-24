import React, { useState } from 'react';
import { Building2, User, ArrowRight, Store, ChevronDown } from 'lucide-react';
import { stores, sections } from '../data/storeData';
import type { Store as StoreType, Section } from '../types';

interface InitialSetupProps {
  onSetupComplete: (config: {
    store: StoreType;
    collaboratorType: 'interno' | 'externo';
    section: Section;
  }) => void;
}

export function InitialSetup({ onSetupComplete }: InitialSetupProps) {
  const [config, setConfig] = useState({
    store: null as StoreType | null,
    collaboratorType: 'interno' as 'interno' | 'externo',
    section: null as Section | null,
  });

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleSubmit = () => {
    if (config.store && config.section) {
      onSetupComplete({
        store: config.store,
        collaboratorType: config.collaboratorType,
        section: config.section,
      });
    }
  };

  const canProceed = config.store && config.section;

  const getBrandColor = (brand: string) => {
    switch (brand) {
      case 'jumbo': return 'from-green-500 to-green-600';
      case 'santa-isabel': return 'from-red-500 to-red-600';
      case 'spid': return 'from-purple-500 to-purple-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getBrandColorSolid = (brand: string) => {
    switch (brand) {
      case 'jumbo': return 'bg-green-500';
      case 'santa-isabel': return 'bg-red-500';
      case 'spid': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getBrandName = (brand: string) => {
    switch (brand) {
      case 'jumbo': return 'Jumbo';
      case 'santa-isabel': return 'Santa Isabel';
      case 'spid': return 'Spid';
      default: return brand;
    }
  };

  const toggleDropdown = (dropdown: string) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
            <h1 className="text-3xl font-bold mb-3">Configuración Inicial</h1>
            <p className="text-blue-100 text-lg">Configura los datos básicos para comenzar</p>
          </div>

          <div className="p-8 space-y-8">
            {/* Store Selection */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Store className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-semibold text-gray-800">Bandera y Local</h2>
              </div>
              
              <div className="relative">
                <button
                  onClick={() => toggleDropdown('store')}
                  className="w-full p-4 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-300 transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-3">
                    {config.store ? (
                      <>
                        <div className={`w-4 h-4 rounded-full ${getBrandColorSolid(config.store.brand)}`} />
                        <div className="text-left">
                          <div className="font-medium text-gray-800">{getBrandName(config.store.brand)}</div>
                          <div className="text-sm text-gray-500">{config.store.name}</div>
                        </div>
                      </>
                    ) : (
                      <span className="text-gray-500">Seleccionar bandera y local</span>
                    )}
                  </div>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                    openDropdown === 'store' ? 'rotate-180' : ''
                  }`} />
                </button>
                
                {openDropdown === 'store' && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-10 max-h-64 overflow-y-auto">
                    {stores.map((store) => (
                      <button
                        key={store.id}
                        onClick={() => {
                          setConfig({ ...config, store });
                          setOpenDropdown(null);
                        }}
                        className="w-full p-4 hover:bg-gray-50 transition-colors flex items-center space-x-3 text-left border-b border-gray-100 last:border-b-0"
                      >
                        <div className={`w-4 h-4 rounded-full ${getBrandColorSolid(store.brand)}`} />
                        <div>
                          <div className="font-medium text-gray-800">{getBrandName(store.brand)}</div>
                          <div className="text-sm text-gray-500">{store.name}</div>
                          <div className="text-xs text-gray-400 capitalize">{store.type}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Collaborator Type */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-semibold text-gray-800">Tipo de Colaborador</h2>
              </div>
              
              <div className="relative">
                <button
                  onClick={() => toggleDropdown('collaborator')}
                  className="w-full p-4 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-300 transition-all duration-200 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full ${
                      config.collaboratorType === 'interno' ? 'bg-blue-500' : 'bg-orange-500'
                    }`} />
                    <div className="text-left">
                      <div className="font-medium text-gray-800">
                        {config.collaboratorType === 'interno' ? 'Colaborador Interno' : 'Colaborador Externo'}
                      </div>
                      <div className="text-sm text-gray-500">
                        {config.collaboratorType === 'interno' ? 'Empleado permanente' : 'Contratista o proveedor'}
                      </div>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                    openDropdown === 'collaborator' ? 'rotate-180' : ''
                  }`} />
                </button>
                
                {openDropdown === 'collaborator' && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-10">
                    {[
                      { value: 'interno', label: 'Colaborador Interno', desc: 'Empleado permanente', color: 'bg-blue-500' },
                      { value: 'externo', label: 'Colaborador Externo', desc: 'Contratista o proveedor', color: 'bg-orange-500' }
                    ].map((type) => (
                      <button
                        key={type.value}
                        onClick={() => {
                          setConfig({ ...config, collaboratorType: type.value as 'interno' | 'externo' });
                          setOpenDropdown(null);
                        }}
                        className="w-full p-4 hover:bg-gray-50 transition-colors flex items-center space-x-3 text-left border-b border-gray-100 last:border-b-0"
                      >
                        <div className={`w-4 h-4 rounded-full ${type.color}`} />
                        <div>
                          <div className="font-medium text-gray-800">{type.label}</div>
                          <div className="text-sm text-gray-500">{type.desc}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Section Selection */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-semibold text-gray-800">Sección</h2>
              </div>
              
              <div className="relative">
                <button
                  onClick={() => toggleDropdown('section')}
                  className="w-full p-4 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-300 transition-all duration-200 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    {config.section ? (
                      <>
                        <div className="w-4 h-4 rounded-full bg-indigo-500" />
                        <div className="text-left">
                          <div className="font-medium text-gray-800">{config.section.name}</div>
                          <div className="text-sm text-gray-500">{config.section.locations.length} ubicaciones</div>
                        </div>
                      </>
                    ) : (
                      <span className="text-gray-500">Seleccionar sección</span>
                    )}
                  </div>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                    openDropdown === 'section' ? 'rotate-180' : ''
                  }`} />
                </button>
                
                {openDropdown === 'section' && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-10 max-h-64 overflow-y-auto">
                    {sections.map((section) => (
                      <button
                        key={section.id}
                        onClick={() => {
                          setConfig({ ...config, section });
                          setOpenDropdown(null);
                        }}
                        className="w-full p-4 hover:bg-gray-50 transition-colors flex items-center space-x-3 text-left border-b border-gray-100 last:border-b-0"
                      >
                        <div className="w-4 h-4 rounded-full bg-indigo-500" />
                        <div>
                          <div className="font-medium text-gray-800">{section.name}</div>
                          <div className="text-sm text-gray-500">{section.locations.length} ubicaciones</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-6">
              <button
                onClick={handleSubmit}
                disabled={!canProceed}
                className={`flex items-center space-x-3 px-8 py-4 rounded-xl transition-all duration-200 ${
                  canProceed
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white transform hover:scale-105 shadow-lg hover:shadow-xl'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <span className="text-lg font-semibold">Comenzar</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}