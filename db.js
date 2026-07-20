<!DOCTYPE html>
<html lang="no">
<head><%- include('partials/head', { title: 'Bestilling' }) %></head>
<body>
  <div class="page">
    <%- include('partials/nav', { navn, erAdmin }) %>

    <p class="section-title">Aktive varer</p>

    <% if (varer.length === 0) { %>
      <p class="empty-note">Ingen aktive varer for øyeblikket. Sjekk tilbake senere.</p>
    <% } %>

    <% varer.forEach(v => { %>
      <div class="vare-card">
        <div class="vare-top">
          <div>
            <h2><%= v.tittel %></h2>
            <% if (v.beskrivelse) { %><p class="vare-desc"><%= v.beskrivelse %></p><% } %>
          </div>
          <% if (v.maks_antall_per_person) { %>
            <span class="pill">Maks <%= v.maks_antall_per_person %>/person</span>
          <% } %>
        </div>

        <form method="POST" action="/bestill/<%= v.id %>" class="vare-form">
          <input type="number" name="antall" min="1" max="<%= v.maks_antall_per_person || '' %>"
                 value="<%= bestiltPrVare[v.id] || 1 %>" required>
          <button type="submit"><%= bestiltPrVare[v.id] ? 'Oppdater bestilling' : 'Bestill' %></button>
        </form>

        <% if (bestiltPrVare[v.id]) { %>
          <p class="din-bestilling">✓ Du har bestilt <%= bestiltPrVare[v.id] %> stk</p>
        <% } %>
      </div>
    <% }) %>
  </div>
</body>
</html>
