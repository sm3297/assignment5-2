// // import React, { useState } from "react";
// // import axios from "axios";
// // import { Link } from "react-router-dom";
// // const showUserApi = "https://6917f5d221a96359486e5d31.mockapi.io/products";

// // export default function Detail() {

// //     const [targetId, setTargetId] = useState("");
// //     const [item, setItem] = useState(null);
// //     const [isLoading, setIsLoading] = useState(false);
// //     const [error, setError] = useState(null);

// //     const handleRead = async () => {
// //         if (!targetId.trim()) {
// //             alert("조회할 상품의 ID를 입력해주세요.");
// //             return;
// //         }
        
// //         setIsLoading(true);
// //         setError(null);
// //         setItem(null); // 새 조회 시작 시 이전 데이터 초기화

// //         try {
// //             const response = await axios.get(`${showUserApi}/${targetId}`);
// //             setItem(response.data);
// //         } catch (err) {
// //             console.error("Failed to read item:", err);
// //             setError(`ID ${targetId}의 데이터를 찾을 수 없습니다.`);
// //         } finally {
// //             setIsLoading(false);
// //         }
// //     };

// //     return (
// //         <div className="container mt-5">
// //             <h1>상품 상세 조회</h1>
            
// //             <div className="mb-4 d-flex align-items-center">
// //                 <label htmlFor="targetIdInput" className="form-label me-2 mb-0">고유번호(ID)</label>
// //                 <input
// //                     id="targetIdInput"
// //                     type="text"
// //                     className="form-control w-25 me-3"
// //                     value={targetId}
// //                     onChange={(e) => setTargetId(e.target.value)}
// //                     placeholder="조회할 상품 ID를 입력"
// //                     disabled={isLoading}
// //                 />
// //                 <button 
// //                     className="btn btn-primary" 
// //                     onClick={handleRead} 
// //                     disabled={isLoading}
// //                 >
// //                     {isLoading ? '조회 중...' : '조회하기'}
// //                 </button>
// //                 <Link to='/list' className="btn btn-secondary ms-2">목록으로</Link>
// //             </div>
            
// //             <hr />


// //             {item  (
// //                 <div className="border p-4 mt-4">
// //                     <h3 className="mb-4">조회 결과 (ID: {item.id})</h3>
// //                     <div className="row mb-3">
// //                         <div className="col-md-3 fw-bold">고유번호(ID)</div>
// //                         <div className="col-md-9">{item.id}</div>
// //                     </div>
// //                     <div className="row mb-3">
// //                         <div className="col-md-3 fw-bold">품목(Type)</div>
// //                         <div className="col-md-9">{item.type}</div>
// //                     </div>
// //                     <div className="row mb-3">
// //                         <div className="col-md-3 fw-bold">품명(Name)</div>
// //                         <div className="col-md-9">{item.name}</div>
// //                     </div>
// //                     <div className="row mb-3">
// //                         <div className="col-md-3 fw-bold">가격(Price)</div>
// //                         <div className="col-md-9">{item.price}원</div>
// //                     </div>
// //                     <div className="row mb-3">
// //                         <div className="col-md-3 fw-bold">재고(Stock)</div>
// //                         <div className="col-md-9">{item.stock}</div>
// //                     </div>
// //                 </div>
// //             )}
            
// //             {!item && (
// //                 <div className="alert alert-warning mt-4">ID를 입력하고 '조회하기' 버튼을 클릭해주세요.</div>
// //             )}
// //         </div>
// //     );
// // }


// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const ShowList = () => {
//   const showUserApi = "https://6917f5d221a96359486e5d31.mockapi.io/products";

//   const [user, setUser] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const [targetId, setTargetId] = useState("");
//   const [modalMode, setModalMode] = useState("");
//   const [inputs, setInputs] = useState({ id: "", type: "", name: "", price: "", stock: "" });

//   const getUsers = async () => {
//     setIsLoading(true);
//     try {
//       const res = await axios.get(showUserApi);
//       setUser(res.data);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     getUsers();
//   }, []);


//     const handleRead = async () => {
//     if (!targetId) {
//       alert("ID를 입력해주세요.");
//       return;
//     }
//     if (!window.confirm("조회 하시겠습니까?")) return;
//     setIsLoading(true);
//     try {
//       const response = await fetch(showUserApi.concat("/") + targetId, {
//         method: "GET",
//       });
//       if (!response.ok) {
//         throw new Error("Failed to read item");
//       }
//       const res = await response.json();
//       alert(JSON.stringify(res));
//     } catch (error) {
//       setError(error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="container mt-5">
      
//       <h1>조회하시고 싶은 상품의 아이디를 입력하세요</h1>
//       <div className="mb-3">
//       고유번호(id)
//       <input 
//             type="text" 
//             className="form-control w-25 d-inline-block ms-2"
//             value={targetId}
//             onChange={(e) => setTargetId(e.target.value)} 
//         />
//       </div>

//       <button className="btn btn-outline-success" onClick={() => {
//             setInputs({ id: "", type: "", name: "", price: "", stock: "" }); 
//             setModalMode("add"); 
//         }}> 추가하기(C) </button>

//         <button className="btn btn-outline-success" onClick={handleRead}> 조회하기(R) </button>


//                         <div className="border p-4 mt-4">
//                      <h3 className="mb-4">조회 결과 (ID: {item.id})</h3>
//                      <div className="row mb-3">
//                          <div className="col-md-3 fw-bold">고유번호(ID)</div>
//                          <div className="col-md-9">{item.id}</div>
//                      </div>
// //                     <div className="row mb-3">
// //                         <div className="col-md-3 fw-bold">품목(Type)</div>
// //                         <div className="col-md-9">{item.type}</div>
// //                     </div>
// //                     <div className="row mb-3">
// //                         <div className="col-md-3 fw-bold">품명(Name)</div>
// //                         <div className="col-md-9">{item.name}</div>
// //                     </div>
// //                     <div className="row mb-3">
// //                         <div className="col-md-3 fw-bold">가격(Price)</div>
// //                         <div className="col-md-9">{item.price}원</div>
// //                     </div>
// //                     <div className="row mb-3">
// //                         <div className="col-md-3 fw-bold">재고(Stock)</div>
// //                         <div className="col-md-9">{item.stock}</div>
// //                     </div>
// //                 </div>
// //             

//             </div>    
//           </div>
//         </div>
//         </>

// };

// export default ShowList;


import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default  function Read () {
    // * API Endpoint *
    const showUserApi = "https://6917f5d221a96359486e5d31.mockapi.io/products";

    const [targetId, setTargetId] = useState("");
    const [item, setItem] = useState(null); // 조회된 상품 데이터
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleRead = async () => {
    if (!targetId) {
      alert("ID를 입력해주세요.");
      return;
    }
    if (!window.confirm("조회 하시겠습니까?")) return;
    setIsLoading(true);
    try {
            const response = await axios.get(`${showUserApi}/${targetId}`);
            setItem(response.data);

      if (!response.ok) {
        throw new Error("Failed to read item");
      }

    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

    return (
        <div className="container mt-5">
            <h1>상품 상세 조회 (R 기능)</h1>
             <div className="mb-3">

                <label>고유번호(ID)</label>
                <input 
                    type="text" 
                    className="form-control w-25 d-inline-block ms-2"
                    value={targetId}
                    onChange={(e) => setTargetId(e.target.value)} 
                    placeholder="조회할 상품 ID"
                />
        <button className="btn btn-outline-success" onClick={handleRead}> 조회하기(R) </button>
         <Link to ='/'> <button type="button" className="btn btn-secondary" >되돌아가기</button> </Link>
            </div>
            
            <hr />

            {item && (
                <div className="border p-4 mt-4">
                    <h2 className="mb-4">조회 결과</h2>
                    <div className="row mb-3">
                        <div className="col-md-3 fw-bold">고유번호(ID)</div>
                        <div className="col-md-9">{item.id}</div>
                    </div>
                    <div className="row mb-3">
                        <div className="col-md-3 fw-bold">품목(Type)</div>
                        <div className="col-md-9">{item.type}</div>
                    </div>
                    <div className="row mb-3">
                        <div className="col-md-3 fw-bold">품명(Name)</div>
                        <div className="col-md-9">{item.name}</div>
                    </div>
                    <div className="row mb-3">
                        <div className="col-md-3 fw-bold">가격(Price)</div>
                        <div className="col-md-9">{item.price}원</div>
                    </div>
                    <div className="row mb-3">
                        <div className="col-md-3 fw-bold">재고(Stock)</div>
                        <div className="col-md-9">{item.stock}</div>
                    </div>
                </div>
            )}
        </div>
    );
};
