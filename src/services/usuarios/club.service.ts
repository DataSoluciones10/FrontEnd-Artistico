

import { clubesApi } from "../../apis";
import { Club, ClubResp, ClubesResp } from "../../interfaces";







export class ClubService {


    static listadoClubes = async():Promise<ClubesResp> => {
        try {
            const { data } = await clubesApi.get<ClubesResp>('/');
            return data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }

    

    static clubPorID = async(id:string):Promise<Club> => {
        try {
            const { data } = await clubesApi.get<ClubResp>(`/id/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }


    static clubPorDirector = async():Promise<ClubesResp> => {
        try {
            const { data } = await clubesApi.get<ClubesResp>(`/miclub`);
            return data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    static createClub = async({ img, ...club }: Club):Promise<Club> => {
        try {

            const formData = new FormData();
            formData.append('images', img);  

            Object.entries(club).forEach(([key, value]) => {
                formData.append(key, value.toString());
            });
            const { data } = await clubesApi.post<ClubResp>('/', formData);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    static updateClub = async({ img, ...club }: Club):Promise<Club> => {
        try {
            const formData = new FormData();
            formData.append('images', img);  

            Object.entries(club).forEach(([key, value]) => {
                formData.append(key, value.toString());
            });
            const { data } = await clubesApi.put<ClubResp>(`/${club.id}`, formData);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    static subirDocumentos = async({ img, ...club }: any):Promise<any> => {
        try {
            const formData = new FormData();
            formData.append('images', img);  

            Object.entries(club).forEach(([key, value]:any) => {
                formData.append(key, value.toString());
            });
            const { data } = await clubesApi.put<ClubResp>(`/documentos/${club.id}`, formData);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




}