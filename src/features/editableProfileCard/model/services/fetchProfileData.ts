import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { Profile } from "@/entities/profile";
import { USER_LOCALSTORAGE_KEY } from "@/shared/const/localstorage";

export const fetchProfileData = createAsyncThunk<
  Profile,
  string | undefined,
  { rejectValue: string }
>("profile/fetchProfileData", async (profileId, thunkAPI) => {
  if(!profileId){
    throw new Error();

  }
  try {
    const response = await axios.get<Profile>(
      `http://localhost:8000/profile/${profileId}`,
      {
        headers: {
          Authorization: USER_LOCALSTORAGE_KEY,
        },
      }
    );

    if (!response.data) {
      throw new Error();
    }

    // localStorage.setItem(USER_LOCALSTORAGE_KEY, JSON.stringify(response.data));
    return response.data;
  } catch (e) {
    console.log(e);
    return thunkAPI.rejectWithValue("error");
  }
});
