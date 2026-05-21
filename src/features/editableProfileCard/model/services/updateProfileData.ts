import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { USER_LOCALSTORAGE_KEY } from "@/shared/const/localstorage";
import { getProfileForm } from "../selectors/getProfile";
import { StateSchema } from "@/app/providers/StoreProvider";
import { Profile } from "@/entities/profile";

export const updateProfileData = createAsyncThunk<
  Profile,
  string,
  { rejectValue: string; state: StateSchema }
>("profile/updateProfileData", async (id, thunkAPI) => {
  const form = getProfileForm(thunkAPI.getState());

  try {
    const response = await axios.put<Profile>(
      "http://localhost:8000/profile/" + id,
      form,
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
