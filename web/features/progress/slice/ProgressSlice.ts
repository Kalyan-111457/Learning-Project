import { completedsectionsbbyuserid, getcourseprogressbyuserid, getprogressbysection, getprogressonuserid, marksectioncomplete, marksectionincomplete } from "@/services/SectionProgress";
import { SectionProgress, SectionProgressRedux } from "@/types/SectIonProgress";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

export const marksectioncompletes = createAsyncThunk("/sectionprogress/complete", async (data: SectionProgress) => marksectioncomplete(data));
export const marksectionincompletes = createAsyncThunk("/sectionprogress/incomplete", async (data: SectionProgress) => marksectionincomplete(data));
export const getprogressonuser_id = createAsyncThunk("/sectionprogress/user", async (userId: number) => getprogressonuserid(userId));
export const getprogressbysection_id = createAsyncThunk("/sectionprogress/section", async (sectionId: number) => getprogressbysection(sectionId));
export const completedsectionbyuser_Id = createAsyncThunk("/sectionprogress/user/completed", async (userId: number) => completedsectionsbbyuserid(userId));
export const getcourseprogressbyuser_id = createAsyncThunk("/sectionprogress/user/courseprogress", async (userId: number) => getcourseprogressbyuserid(userId));

const initialState: SectionProgressRedux = {
    AllSectionProgress: [],
    sectionprogress: null,
    loading: false,
    error: null,
};

const progressSlice = createSlice({
    name: "Progress Slice",
    initialState,
    reducers: {
        setloading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },
        setError(state, action: PayloadAction<string | null>) {
            state.error = action.payload;
        },
        selectedprogress(state, action: PayloadAction<SectionProgress | null>) {
            state.sectionprogress = action.payload;
        },
    },
    extraReducers(builder) {
        builder
            .addCase(marksectioncompletes.pending, pending)
            .addCase(marksectioncompletes.fulfilled, fulfilled)
            .addCase(marksectioncompletes.rejected, (state, action) => rejected(state, action.error.message, "Unable to mark the section as complete"))
            .addCase(marksectionincompletes.pending, pending)
            .addCase(marksectionincompletes.fulfilled, fulfilled)
            .addCase(marksectionincompletes.rejected, (state, action) => rejected(state, action.error.message, "Unable to mark the section as incomplete"))
            .addCase(getprogressonuser_id.pending, pending)
            .addCase(getprogressonuser_id.fulfilled, progressFulfilled)
            .addCase(getprogressonuser_id.rejected, (state, action) => rejected(state, action.error.message, "Failed to fetch user progress"))
            .addCase(getprogressbysection_id.pending, pending)
            .addCase(getprogressbysection_id.fulfilled, progressFulfilled)
            .addCase(getprogressbysection_id.rejected, (state, action) => rejected(state, action.error.message, "Failed to fetch section progress"))
            .addCase(completedsectionbyuser_Id.pending, pending)
            .addCase(completedsectionbyuser_Id.fulfilled, progressFulfilled)
            .addCase(completedsectionbyuser_Id.rejected, (state, action) => rejected(state, action.error.message, "Failed to fetch completed sections"))
            .addCase(getcourseprogressbyuser_id.pending, pending)
            .addCase(getcourseprogressbyuser_id.fulfilled, progressFulfilled)
            .addCase(getcourseprogressbyuser_id.rejected, (state, action) => rejected(state, action.error.message, "Failed to fetch course progress"));
    },
});

function pending(state: SectionProgressRedux) {
    state.loading = true;
    state.error = null;
}

function fulfilled(state: SectionProgressRedux) {
    state.loading = false;
}

function progressFulfilled(state: SectionProgressRedux, action: PayloadAction<SectionProgress[]>) {
    state.loading = false;
    state.AllSectionProgress = action.payload;
}

function rejected(state: SectionProgressRedux, message: string | undefined, fallback: string) {
    state.loading = false;
    state.error = message ?? fallback;
}

export const { selectedprogress, setError, setloading } = progressSlice.actions;
export default progressSlice.reducer;
