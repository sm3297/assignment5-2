import React, { useEffect, useState } from "react";
import axios from "axios";
import {Link} from 'react-router-dom';

export default function List(){

    const showUserApi = "https://6917f5d221a96359486e5d31.mockapi.io/products";
    const [user, setUser] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
      const [targetId, setTargetId] = useState("");
        const [error, setError] = useState(null);
        
    const getUsers = async () => {
        setIsLoading(true);
        try {
        const res = await axios.get(showUserApi);
        setUser(res.data);
        } catch (err) {
        console.log(err);
        } finally {
        setIsLoading(false);
        }
    };

    useEffect(() => {
        getUsers();
    }, []);

    const handelDelete = async () => {
    console.log("id : -", targetId);
    if (!window.confirm("삭제 하시겠습니까?")) return;
    setIsLoading(true);
    try {
      const response = await fetch(showUserApi.concat("/") + targetId, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete item");
      }
      setUser(user.filter((item) => item.id !== targetId));
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

    return(
  
    <div className="container mt-5">
      <h1>상품 관리</h1>
        <br />

        <Link to ='/create'> <button className="btn btn-outline-success"> 추가하기(C) </button> </Link>

        <Link to ={`/detail/${targetId}`}> <button className="btn btn-outline-success"> 조회하기(R) </button> </Link>

        <Link to ='/update'> <button className="btn btn-outline-success"> 수정하기(U) </button> </Link>

        <br /> 

        <div className="mb-3">
            삭제 전용 : 고유번호(id)
            <input 
                type="text" 
                className="form-control w-25 d-inline-block ms-2"
                value={targetId}
                onChange={(e) => setTargetId(e.target.value)} 
                placeholder="삭제 할 상품 ID"
            />
            <button id="btn_delete" class="btn btn-outline-danger" onClick={handelDelete}>삭제하기(D)</button>
        </div>

        <br />

        <span style={{ color: "red" }}>* </span> 추가 또는 수정시 모든 빈칸을 입력하지 않으시면, 저장이 되지 않습니다.
        <br /> 
        <span style={{ color: "red" }}>* </span> 삭제시 해당하는 품명 id만 입력해주세요.
        <br /> 
        <span style={{ color: "red" }}>* </span> 수정시 id를 반드시 기입후 수정할 내용을 입력해주세요.
        <br />
        <span style={{ color: "red" }}>* </span> 조회버튼 클릭 시, 전용 페이지에서 id를 기입후 조회가능합니다.
        <br />

        <hr />
        <div className="mb-3">
            <h2>상품 목록</h2>
            <div id="div_list">
                {user.map((item) => (
                    <div key={item.id} className="border-bottom p-2">
                        {item.id} : {item.name} | 품목 : {item.type} | 가격 : {item.price}원 | 재고 ({item.stock})
                    </div>
                ))}
            </div>
        </div>
    </div>

    );
}