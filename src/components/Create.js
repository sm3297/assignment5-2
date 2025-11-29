import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import {Link} from 'react-router-dom';

export default function Create(){

    const showUserApi = "https://6917f5d221a96359486e5d31.mockapi.io/products";

    const [isLoading, setIsLoading] = useState(false);
    const [inputs, setInputs] = useState({ id: "", type: "", name: "", price: "", stock: "" });
    const refType = useRef(0);
    const refName = useRef(0);
    const refPrice = useRef(0);
    const refStock = useRef(0);

    const handleCreate = async () => {

    if(inputs.type.trim() === "" ){
        alert("품목(type)을 입력하세요.");
        refType.current.focus();
        return;
    }

    if(inputs.name.trim() === "" ){
        alert("품명(name)을 입력하세요.");
        refName.current.focus();
        return;
    }

    if(inputs.price.trim() === "" ){
        alert("가격(price)을 입력하세요.");
        refPrice.current.focus();
        return;
    }

    setIsLoading(true);
    try {
        const response = await fetch(showUserApi, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            type: inputs.type,
            name: inputs.name,
            price: inputs.price,
            stock: inputs.stock
        }),
        });
        if (!response.ok) {
        throw new Error("Failed to add item");
        }
        const res = await response.json();
        alert(JSON.stringify(res)); 
    } catch (error) {
        alert(error.message);
    } finally {
        setIsLoading(false);
    }
    };

    return(
        <>
        <div className="modal-backdrop fade show"></div>
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">

                <div className="modal-header">
                  <h1 className="modal-title fs-5" id="exampleModalLabel">추가하기(C)</h1>
                   <Link to ='/'><button type="button" className="btn-close" aria-label="Close"></button></Link>
                </div>

                <div className="modal-body">
                  <div className="mb-3">
                      <label className="form-label"> 품목(type)</label>
                      <input type="text" id="input_type" placeholder="electronics" value={inputs.type} onChange={(e) => setInputs({ ...inputs, type: e.target.value })} ref={refType} /> <br/>
                  </div>

                  <div className="mb-3">
                      <label className="form-label">품명(name)</label>
                      <input type="text" id="input_name"  placeholder="smartphone" value={inputs.name} onChange={(e) => setInputs({ ...inputs, name: e.target.value })} ref={refName}/> <br/>
                  </div>

                  <div className="mb-3">
                      <label className="form-label">가격(price)</label>
                      <input type="number" id="input_price"  placeholder="9000000" value={inputs.price} onChange={(e) => setInputs({ ...inputs, price: e.target.value })} ref={refPrice}/> <br/>
                  </div>

                  <div className="mb-3">
                      <label className="form-label">재고 (stock)</label>
                      <input type="number" id="input_stock"  placeholder="10" value={inputs.stock} onChange={(e) => setInputs({ ...inputs, stock: e.target.value })} ref={refStock}/> <br/>
                  </div>
                </div>

                <div className="modal-footer">

                  <Link to ='/'> <button type="button" className="btn btn-secondary" >Close</button> </Link>

                  <button id="btn_add" type="button" className="btn btn-primary" onClick={handleCreate}>Save</button>
                  <div>추가 하고 싶지 않으시면, 바로 close를 눌러 주세요</div>
                  <div>4가지 칸을 모두 작성했을시, 반드시 save 클릭후 close를 눌러 주세요</div>
                
                </div>

            </div>    
          </div>
        </div>
        </>
    );  
}

