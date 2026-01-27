function full(r) {
  const headers = {};
  Object.keys(r.headersIn).forEach((key) => {
    headers[key] = r.headersIn[key];
  });

  r.headersOut["Content-Type"] = "application/json; charset=utf-8";
  r.return(
    200,
    JSON.stringify(
      {
        method: r.method,
        uri: r.uri,
        headers,
      },
      null,
      2,
    ),
  );
}

export default { full };
