<template>
  <section class="py-4">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <h1 class="h3 mb-3">Login</h1>
        <form>
          <div class="mb-3">
            <label for="login-username" class="form-label">Username</label>
            <input id="login-username" type="text" class="form-control" />
          </div>
          <div class="mb-3">
            <label for="login-password" class="form-label">Password</label>
            <input id="login-password" type="password" class="form-control" />
          </div>
          <button type="submit" class="btn btn-primary">Login</button>
        </form>
        <div class="alert alert-info mt-3">
          <div>Username: member</div>
          <div>Password: Library123!</div>
        </div>
      </div>
    </div>
  </section>
</template>
