# Khimji Jewellers Analytics API plan

This plan covers only the four active project pages:

1. Sign In
2. Home/Dashboard
3. Alerts
4. Reports

The current phase uses no database and no real business data. Only the health endpoint is implemented. Future business endpoints will use clearly separated temporary in-memory data before MongoDB is introduced.

## Implemented now

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Confirms that the API process is running. |

## Sign In and authentication

The current frontend performs demo authentication locally. These endpoints are planned for the later backend integration:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/sign-in` | Accept a mobile number and password, then create an OTP challenge. |
| POST | `/api/auth/otp/verify` | Verify the OTP challenge and create an authenticated session. |
| POST | `/api/auth/logout` | End the authenticated session. |
| GET | `/api/auth/me` | Return the currently authenticated showroom owner or manager. |

The existing frontend demo OTP is not copied into the backend yet. Real authentication should be designed before this API is implemented.

## Home/Dashboard

The current Home/Dashboard UI is represented by the existing Today page. It needs visitor totals, buying groups, bills, conversion, hourly visitor data, visitor split, camera/showroom context, and counter staffing.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/showrooms` | Populate the showroom selector and camera status. |
| GET | `/api/showrooms/:showroomId/dashboard?date=YYYY-MM-DD` | Return dashboard summary metrics. |
| GET | `/api/showrooms/:showroomId/dashboard/visitors-by-hour?date=YYYY-MM-DD` | Return hourly visitor counts by the categories used by the UI. |
| GET | `/api/showrooms/:showroomId/dashboard/visitor-split?date=YYYY-MM-DD` | Return visitor split totals. |
| GET | `/api/showrooms/:showroomId/dashboard/counters` | Return current staffed or empty counter status. |

## Alerts

The current frontend already shows alert records inside the Home/Dashboard components, and Alerts is one of the four active team pages.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/showrooms/:showroomId/alerts?status=open` | Return alerts for a showroom. |
| GET | `/api/showrooms/:showroomId/alerts/:alertId` | Return one alert. |
| PATCH | `/api/showrooms/:showroomId/alerts/:alertId/acknowledge` | Acknowledge an alert. |

## Reports

The current Reports page supports Day, Week, Month, and Custom periods. It renders visitor/buying-group series, visitor group sizes, counter gaps, and security events.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/showrooms/:showroomId/reports?period=day` | Return report data for a standard period. |
| GET | `/api/showrooms/:showroomId/reports?from=YYYY-MM-DD&to=YYYY-MM-DD` | Return report data for a custom date range. |
| GET | `/api/showrooms/:showroomId/reports/export?period=week` | Future server-side export if export generation moves from the frontend to the API. |

## Not included in this phase

No backend modules or API plans are being created for any page or component outside the four active pages listed above.
