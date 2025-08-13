import React, { useEffect, useState } from 'react';
import { fetchGestiones } from '../../api/apiClient';
import { Gestion } from '../../types';

const GestionList: React.FC = () => {
    const [gestiones, setGestiones] = useState<Gestion[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadGestiones = async () => {
            try {
                const data = await fetchGestiones();
                setGestiones(data);
            } catch (err) {
                setError('Error al cargar las gestiones');
            } finally {
                setLoading(false);
            }
        };

        loadGestiones();
    }, []);

    if (loading) {
        return <div>Cargando...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Lista de Gestiones</h2>
            <ul>
                {gestiones.map((gestion) => (
                    <li key={gestion.id}>
                        {gestion.nombre} - {gestion.descripcion}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default GestionList;