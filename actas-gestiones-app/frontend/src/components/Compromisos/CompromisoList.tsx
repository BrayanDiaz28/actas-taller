import React, { useEffect, useState } from 'react';
import apiClient from '../../api/apiClient';
import { Compromiso } from '../../types';

const CompromisoList: React.FC = () => {
    const [compromisos, setCompromisos] = useState<Compromiso[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCompromisos = async () => {
            try {
                const response = await apiClient.get('/compromisos/');
                setCompromisos(response.data);
            } catch (err) {
                setError('Error al cargar los compromisos');
            } finally {
                setLoading(false);
            }
        };

        fetchCompromisos();
    }, []);

    if (loading) {
        return <div>Cargando compromisos...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Lista de Compromisos</h2>
            <ul>
                {compromisos.map(compromiso => (
                    <li key={compromiso.id}>
                        {compromiso.descripcion}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CompromisoList;