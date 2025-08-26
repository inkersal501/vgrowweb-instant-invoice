import axios from 'axios';  
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom'
import InvoiceData from '../components/InvoiceData';
import {baseUrl} from "../js/config";

function ViewInvoice() {

    const {id} = useParams();
    const [loading, setLoading] = useState(true);
    const [invoice, setInvoice] = useState({});   

     useEffect(() => {
        const fetchInvoice = async () => {
            console.log(id)
            try { 
                const res = await axios.get(`${baseUrl}/invoices/${id}`);
                setInvoice(res.data);
            } catch (err) {
                console.error("Error fetching invoice:", err);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchInvoice(); 
        }
    }, [id]);
    
    return (
        <div>
            {loading ? "Loading.." :
            <div>
                <InvoiceData invoice={invoice}/>
                <div className='text-center mt-5'>
                    <button 
                    onClick={()=>window.print()}
                    className='print-btn px-8 py-3 text-white bg-blue-700 rounded-lg'>Print</button>
                </div>
                
            </div>
            }
        </div>
    )
}

export default ViewInvoice;