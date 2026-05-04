import { Route, Switch, Redirect } from "wouter";
import { Provider } from "./components/provider";
import { BookingProvider } from "./store/booking";
import BookingSheet from "./components/BookingSheet";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

import Splash from "./pages/splash";
import HomePage from "./pages/home";
import BrowsePage from "./pages/browse";
import SalonDetailsPage from "./pages/salon-details";
import ConfirmationPage from "./pages/confirmation";
import BookingsPage from "./pages/bookings";
import AccountPage from "./pages/account";

function App() {
  return (
    <Provider>
      <BookingProvider>
        <Switch>
          <Route path="/" component={Splash} />
          <Route path="/home" component={HomePage} />
          <Route path="/browse" component={BrowsePage} />
          <Route path="/salon/:id" component={SalonDetailsPage} />
          <Route path="/confirmation" component={ConfirmationPage} />
          <Route path="/bookings" component={BookingsPage} />
          <Route path="/account" component={AccountPage} />
          <Route><Redirect to="/" /></Route>
        </Switch>
        <BookingSheet />
        {import.meta.env.DEV && <AgentFeedback />}
        {<RunableBadge />}
      </BookingProvider>
    </Provider>
  );
}

export default App;
