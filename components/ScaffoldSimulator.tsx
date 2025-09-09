
import React, { useState } from 'react';

const InputField: React.FC<{label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string; pattern?: string; title?: string}> = 
    ({ label, value, onChange, placeholder, pattern, title }) => (
    <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
        <input
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            pattern={pattern}
            title={title}
            required
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
    </div>
);


const ScaffoldSimulator: React.FC = () => {
    const [uuaa, setUuaa] = useState('');
    const [country, setCountry] = useState('es');
    const [jobName, setJobName] = useState('');
    const [jobVersion, setJobVersion] = useState('00');
    const [generatedCode, setGeneratedCode] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const fullJobName = `${uuaa}-${country.toUpperCase()}-JSPRK-${jobName}-V${jobVersion}`;
        const packageName = `com.bbva.${uuaa}.${country}.jsprk.${jobName}.v${jobVersion}`;
        
        const builderCode = `
package ${packageName};

import ...;

@Builder
public class Job${jobName}Builder extends RegisterSparkBuilder {
    
    @Override
    public SourcesList registerSources() {
        // TODO: Registrar orígenes de datos
        return SourcesList.builder().build();
    }

    @Override
    public TargetsList registerTargets() {
        // TODO: Registrar destinos de datos
        return TargetsList.builder().build();
    }

    @Override
    public Transform registerTransform() {
        // TODO: Registrar la transformación
        return new Transformer();
    }
}
        `;

        const transformerCode = `
package ${packageName};

import ...;

public class Transformer implements com.bbva.lrba.spark.domain.Transform {

    @Override
    public Map<String, Dataset<Row>> transform(Map<String, Dataset<Row>> datasets) {
        // TODO: Implementar lógica de transformación
        return new HashMap<>();
    }
}
        `;

        setGeneratedCode(`// Job Name: ${fullJobName}\n\n// File: Job${jobName}Builder.java\n${builderCode}\n\n// File: Transformer.java\n${transformerCode}`);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-extrabold mb-4 text-white">Simulador de Scaffolding</h1>
            <p className="text-lg text-gray-400 mb-8">
                Genera el código base para un nuevo Job LRBA rellenando el siguiente formulario, basado en las convenciones de nomenclatura.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                    <h2 className="text-2xl font-bold text-white mb-6">Definición del Job</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <InputField label="UUAA" value={uuaa} onChange={e => setUuaa(e.target.value.toUpperCase())} placeholder="ZGW1" pattern="[A-Z][A-Z0-9]{3}" title="UUAA debe tener 4 caracteres alfanuméricos, empezando con una letra." />
                        <div>
                           <label className="block text-sm font-medium text-gray-300 mb-1">País</label>
                           <select value={country} onChange={e => setCountry(e.target.value)} className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cyan-500">
                                <option value="es">España (es)</option>
                                <option value="gl">Global (gl)</option>
                                <option value="mx">México (mx)</option>
                           </select>
                        </div>
                        <InputField label="Nombre del Job" value={jobName} onChange={e => setJobName(e.target.value.toUpperCase())} placeholder="MI_PROCESO" pattern="[A-Z][_A-Z0-9]{1,15}" title="Nombre del Job en mayúsculas, hasta 15 caracteres." />
                        <InputField label="Versión del Job (VXX)" value={jobVersion} onChange={e => setJobVersion(e.target.value)} placeholder="00" pattern="[0-9]{2}" title="Dos dígitos para la versión." />
                        
                        <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-4 rounded-lg transition-colors mt-6">
                            Generar Código
                        </button>
                    </form>
                </div>
                
                <div className="bg-gray-900 p-6 rounded-lg border border-gray-700">
                     <h2 className="text-2xl font-bold text-white mb-6">Código Generado</h2>
                     {generatedCode ? (
                        <pre className="bg-gray-900 text-sm text-cyan-300 rounded-lg overflow-x-auto h-96"><code>{generatedCode}</code></pre>
                     ) : (
                        <div className="flex items-center justify-center h-full text-gray-500">
                            <p>El código generado aparecerá aquí.</p>
                        </div>
                     )}
                </div>
            </div>
        </div>
    );
};

export default ScaffoldSimulator;
