import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Acta } from '../../types';

const ActaList: React.FC = () => {
    const [actas, setActas] = useState<Acta[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchActas = async () => {
            try {
                const response = await axios.get('/api/actas/');
                setActas(response.data);
            } catch (err) {
                setError('Error al cargar las actas');
            } finally {
                setLoading(false);
            }
        };

        fetchActas();
    }, []);

    if (loading) {
        return <div>Cargando...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h1>Lista de Actas</h1>
            <ul>
                {actas.map((acta) => (
                    <li key={acta.id}>
                        <h2>{acta.titulo}</h2>
                        <p>{acta.descripcion}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ActaList;