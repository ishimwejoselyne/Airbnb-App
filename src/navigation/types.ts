export type RootStackParamList = {
  Home: undefined;
  Listings: { category?: string } | undefined;
  ListingDetail: { id: string };
  SavedListings: undefined;
  CreateListing: undefined;
  Login: undefined;
  Signup: undefined;
  Dashboard: undefined;
  ManageBookings: undefined;
  ManageListings: undefined;
  ManageLikes: undefined;
  Profile: undefined;
  EditProfile: undefined;
  BookingConfirmation: { booking?: string } | undefined;
};
