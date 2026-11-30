"use client"
import { METHODS } from "http";
import "../admin-panel.css"
import "../CommissionPanel.css"
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";



export type Commission = {
    name: string;
    type: string;
    description: string;
    date: string;
    id: string;
    status: string;
    onSelect: ()=> void
};

function CommissionEntry({commission, onSelect}: {commission: Commission; onSelect: ()=>void;}){
    return(
        <div className="CommissionEntry">
            <button className="CommissionButton" onClick={onSelect}>
                <p>Name: {commission.name}</p>
                <p>Type: {commission.type}</p>
                <p>Status: {commission.status}</p>
                <p className="Description">{commission.description}</p>
                <p className="DateOrdered">Date Ordered: {commission.date}</p>
                <p className="commID">Commission ID: {commission.id}</p>
            </button>    
        </div>
    );
}

export default function CommissionsPage(){
    const [commissionsType, setCommissionsType] = useState<string>();
    const [commissions, setCommissions] = useState<Commission[]>([]);
    const [selectedCommission, setSelectedCommission] = useState<Commission | null>(null);
    const [commissionInfo, setCommissionInfo] = useState<Commission | null>(null);
    const [viewHistory, setViewHistory] = useState<boolean>();
    const modal = document.getElementById("modal");
    
    function activatemodal(x:boolean){
        if(modal){
            if(x || (modal.style.display == "block")){
                modal.style.display = "block"
            }
            else{
                modal.style.display = "none"
            }
        }
    }
    const updateCommisionPanel=async(type: string | undefined) => {
        if(type == "Incoming"){
            updateCommissions("1");
        }
        else if(type == "Outgoing"){
            updateCommissions("2");
        }
        else if(type == "History"){
            updateCommissions("3");
        }
        else if (type == "All"){
            updateCommissions("4");
        }
    }
    /*
        Name: Update Commissions
        Usage: Loads commissions from database
        Description:
        Loads database elements based on the given ID of the query value,
        loads each entry or "row" from the data json file, and assigns the values
        to the setCommission state which takes an array of Commission objects
        (im not sure why row isnt implict here but it works ¯\_(ツ)_/¯)
    */
    const updateCommissions= async(commid:string) => {
        const response = await fetch(`/api/posts?id=${commid}`, {method: 'GET'});
        const data = await response.json();
        console.log(data)
        setCommissions(data.map(row=>({
            id: row.COMMISSION_ID,
            name: row.COMMISSIONER_NAME,
            type: row.COMMISSION_TYPE,
            date: row.COMMISSION_DATE,
            description: row.COMMISSION_DESC,
            status: row.COMMISSION_STATUS,
        })))
        return () => {};
    }
    
    /*
        Name: Commission Page use effect
        Usage: Loads inital commission value of "1"
        Description:
        used to asynchronously load the incoming commissions upon page
        reloading as thats what its defaulted to.
    */
    useEffect(() => {
    const loadCommissions = async () => {
         updateCommissions("1")
    };
        loadCommissions();
    }, []);

    
    const sendUpdate = async (commID: string,status:string) => {
        const responseIn = await fetch(`/api/posts?dbTbl=${"COMMISSION_DATA"}
        &tblCol=${"COMMISSION_STATUS"}
        &tblColVar=${encodeURIComponent(status)}
        &tblIden=${"COMMISSION_ID"}
        &tblIdenID=${encodeURIComponent(commID)}`
        , {method: 'POST'});
        console.log(await responseIn.json())
    };

   
   
    
    return (
        <>
        <div className="CommissionsPage" id ="Commissions">            
            <div className="SearchBar"> <p>Search...</p></div>
                <div className="CommissionsFilter">
                    
                    <button className="CommissionTag" onClick={() =>{
                        setCommissionsType("Incoming")
                        updateCommisionPanel("Incoming")
                    }}> 
                        <p>Incoming Commissions</p>
                    </button>

                    <button className="CommissionTag" onClick={() =>{
                        setCommissionsType("Outgoing")
                        updateCommisionPanel("Outgoing")
                    }}> 
                        <p>Outcoming Commissions</p>
                    </button>

                    <button className="CommissionTag" onClick={() =>{
                        setCommissionsType("History")
                        updateCommisionPanel("History")
                    }}> 
                        <p>Commission History</p>
                    </button>

                    <button className="CommissionTag" onClick={() =>{
                        setCommissionsType("All")
                        updateCommisionPanel("All")
                    }}> 
                        <p>View All Commissions</p>
                    </button>
                </div>
                <div className="CommissionsLower">
                    <div className="viewCommissionType">
                        <div className="FilterButton">
                            <button className="filterActivate">Filter By... </button>
                            
                        </div>
                        {commissions.map((commission) => (
                            <CommissionEntry key={commission.id} commission={commission} onSelect={()=> setCommissionInfo(commission) }/>
                        ))}
                    </div>   
                    <div className="CommissionInfo">
                        {commissionInfo &&(
                            <div>
                        <div className="CommissionInfoUpper">
                            <div className="CommissionEntryTitles">
                                <h2>Commission Name: {commissionInfo.name}</h2>
                                <p>Commission ID: {commissionInfo.id}</p>
                                <p>Date Ordered: {commissionInfo.date}</p>
                                <p>Current Status:{commissionInfo.status}</p>
                            </div>
                        <div className="DescriptionBox">
                            <p>{commissionInfo.description}</p>
                        </div>
                    </div>
                    <div className="CommissionInfoLower">
                        <div className="upBoxBuffer">
                            <div className="UploadBox">
                                <p>Reference Art Here</p>
                            </div>
                        </div>
                        <div className="commBoxBuffer">
                            <div className="commbox">
                                <button  onClick={
                                commissionInfo.status === "Incoming"?
                                    () =>{
                                    sendUpdate(commissionInfo.id,"'Outgoing'")
                                    updateCommisionPanel("Incoming")}:
                                    () =>{
                                    sendUpdate(commissionInfo.id,"'Finished'")
                                    updateCommisionPanel("Outgoing")
                                    }
                                }>{commissionInfo.status === "Incoming" ? "Accept" : "Complete"}
                                </button>
                            </div>
                            <div className="commbox">
                                <button  onClick={
                                commissionInfo.status === "Incoming"?
                                    () =>{
                                    sendUpdate(commissionInfo.id,"'Declined'")
                                    updateCommisionPanel("Incoming")}:
                                    () =>{
                                    sendUpdate(commissionInfo.id,"'Cancelled'")
                                    updateCommisionPanel("Outgoing")
                                    }
                                }>{commissionInfo.status === "Incoming" ? "Decline" : "Cancel"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>   
                )}
            </div>
        </div>
    </div>
        </>
    );
}



