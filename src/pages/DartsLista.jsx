import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export const DartsLista = () => {
    const [dartsosok, setDartsosok] = useState([]);
    const [tolt, setTolt] = useState(false);
    const [hiba, setHiba] = useState(null);

    useEffect(()=> {
        setTolt(true);
        axios
        .get("https://darts.sulla.hu/darts")
        .then((res) => setDartsosok(res.data))
        .catch((error) => {
            setHiba(error);
            console.error("Hiba: ", hiba)})
        .finally(()=> setTolt(false));
        },[]);
return (
    <div className="p-5 m-auto text-center content bg-ivory">
    {tolt ? 
    <div className="spinner-border text-warning"></div> : 
    <div>
        <h2>Darts versenyzők</h2>
        {dartsosok.map((dartsos, index) =>(
            <div className="card col-sm-3 d-inline-block m-1 p-2" key={index}>
                <p className="text-dark">Darts versenyző neve: <br /> { dartsos.name }</p>
                <p className="text-danger">Születési éve: { dartsos.birth_date }</p>
                <p className="text-danger">Nyert világbajnokságai: { dartsos.world_ch_won }</p>
                <div className="card-body">
                    <Link to={ dartsos.profile_url } className="btn btn-primary" target="_blank">
                    Profil link</Link><br /><br />
                    <Link to={ "/darts/" + dartsos.id }>
                    <img alt={ dartsos.name }
                    className="img-fluid"
                    style={{ maxHeight: 200 }}
                    src={ dartsos.image_url || "https://placehold.co/400x800" } /></Link>
                    <br />
                    <Link to={ "/darts/" + dartsos.id }>
                    <i className="bi bi-eye fs-2"></i></Link> &nbsp;&nbsp;
                    <Link to={"/mod-darts/" + dartsos.id}>
                    <i className="bi bi-pencil fs-2"></i></Link> &nbsp;&nbsp;
                    <Link to={"/del-darts/" + dartsos.id}>
                    <i className="bi bi-trash3 fs-2"></i></Link>
                </div>
            </div>
        ))}
    </div>
    
    }
    </div>
);
}