import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import {Link} from 'react-router-dom';

export default function Update(){

    const showUserApi = "https://6917f5d221a96359486e5d31.mockapi.io/products";

    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [inputs, setInputs] = useState({ id: "", type: "", name: "", price: "", stock: "" });
    const refType = useRef(0);
    const refName = useRef(0);
    const refPrice = useRef(0);
    const refStock = useRef(0);
    const refId = useRef(0);
    const countRef = useRef(0);


    const handleValid= async () => {
    
    if(id.trim() === "" ){
        alert("고유번호(id) 입력하세요.");
        refId.current.focus();
        return;
    }

    if(type.trim() === "" ){
        alert("품목(type) 입력하세요.");
        refType.current.focus();
        return;
    }

    if(name.trim() === "" ){
        alert("품명(name) 입력하세요.");
        refName.current.focus();
        return;
    }

    if(price.trim() === "" ){
        alert("가격(price) 입력하세요.");
        refPrice.current.focus();
        return;
    }
    if(stock.trim() === "" ){
        alert("재고(stock) 입력하세요.");
        refStock.current.focus();
        return;
    }
    }

  const [id, setId] = useState("");
  const onChangeId = async (e) => {
      setId(e.target.value);
       countRef.current++;
           setIsLoading(true);
    try {
      const response = await fetch(showUserApi.concat("/") + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: e.target.value,
          type: type,
          name: name,
          price: price,
          stock: stock
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to update item");
      }
      const res = await response.json();
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  const [type, setType] = useState("");
  const onChangeType = async (e) => {
      setType(e.target.value);
        countRef.current++;
        setIsLoading(true);
    try {
      const response = await fetch(showUserApi.concat("/") + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: id,
          type: e.target.value,
          name: name,
          price: price,
          stock: stock
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to update item");
      }
      const res = await response.json();
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }
  
  const [name, setName] = useState("");
  const onChangeName = async (e) => {
      setName(e.target.value);
        countRef.current++;
        setIsLoading(true);
    try {
      const response = await fetch(showUserApi.concat("/") + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: id,
          type: type,
          name: e.target.value,
          price: price,
          stock: stock
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to update item");
      }
      const res = await response.json();
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  const [price, setPrice] = useState("");
  const onChangePrice  = async (e) => {
      setPrice(e.target.value);
       countRef.current++;
                                setIsLoading(true);
    try {
      const response = await fetch(showUserApi.concat("/") + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: id,
          type: type,
          name: name,
          price: e.target.value,
          stock: stock
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to update item");
      }
      const res = await response.json();
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
       
  }
  
const [stock, setStock] = useState("");
  const onChangeStock = async (e) => {
    setStock(e.target.value);
           countRef.current++;
                                setIsLoading(true);
    try {
      const response = await fetch(showUserApi.concat("/") + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: id,
          type: type,
          name: name,
          price: price,
          stock:  e.target.value
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to update item");
      }
      const res = await response.json();
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }
    return(
        <>
        <div className="modal-backdrop fade show"></div>
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">

                <div className="modal-header">
                  <h1 className="modal-title fs-5" id="exampleModalLabel">수정하기(U)</h1>
                   <Link to ='/'><button type="button" className="btn-close" aria-label="Close"></button></Link>
                </div>

                <div className="modal-body">
                <div> </div>
                  현재 실시간으로 수정되고 있는 횟수(단위 : 한단어) {countRef.current}

                  <div className="mb-3">
                    <label className="form-label"> 고유번호(id) </label>
                    <input value={id} placeholder="1" onChange={onChangeId} type="number" ref={refId}/> <br/>
                          <div>{id}</div>
                  </div>

                  <div className="mb-3">
                      <label className="form-label"> 품목(type)</label>
                     <input value={type} placeholder="electronics" onChange={onChangeType} type="text" ref={refType}/> <br/>
                        <div>{type}</div>
                  </div>

                  <div className="mb-3">
                      <label className="form-label">품명(name)</label>
                        <input value={name} placeholder="smartphone" onChange={onChangeName} type="text" ref={refName}/> <br/>
                        <div>{name}</div>
                  </div>

                  <div className="mb-3">
                      <label className="form-label">가격(price)</label>
                        <input value={price} placeholder="입력하세요!" onChange={onChangePrice} type="number" ref={refPrice}/>
                        <div>{price}</div>
                  </div>

                  <div className="mb-3">
                      <label className="form-label">재고 (stock)</label>
                        <input value={stock} placeholder="10" onChange={onChangeStock} type="number" ref={refStock}/>
                        <div>{stock}</div>
                  </div>
                </div>

                <div className="modal-footer">
                  <Link to ='/'> <button type="button" className="btn btn-secondary" >Close</button> </Link>
                 <button id="btn_add" type="button" className="btn btn-primary" onClick={handleValid}>유효성 체크</button>
                 <div>유효성 체크버튼을 통해 유효성 검사를 완료해주세요.</div>
                 <div>5가지 칸을 모두 작성했을시, 반드시 유효성 체크 클릭후 팝업이 뜨지 않았을때 close를 눌러서 List로 돌아가 주세요.</div>
                </div>

            </div>    
          </div>
        </div>
       </>
   );  
}



