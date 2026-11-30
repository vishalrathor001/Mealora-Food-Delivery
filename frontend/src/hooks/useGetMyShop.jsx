import axios from 'axios'
import React, { useEffect } from 'react'
import { serverUrl } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setMyShopData, setMyShopLoading } from '../redux/ownerSlice'

function useGetMyshop() {
    const dispatch = useDispatch()
    const { userData } = useSelector(state => state.user)

    useEffect(() => {

        if (userData?.role !== "owner") return

        const fetchShop = async () => {
            dispatch(setMyShopLoading(true))

            try {
                const result = await axios.get(
                    `${serverUrl}/api/shop/get-my`,
                    { withCredentials: true }
                );

                dispatch(setMyShopData(result.data))

            } catch (error) {
                console.log("Fetch shop error:", error)
            } finally {
                dispatch(setMyShopLoading(false))
            }
        };

        fetchShop()

    }, [userData?._id, userData?.role, dispatch])
}

export default useGetMyshop