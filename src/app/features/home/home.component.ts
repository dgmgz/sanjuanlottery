import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LotteryStoreService } from '../../core/services/lottery-store.service';

@Component({
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    <div class="page-shell">
      <section class="hero-panel">
        <div class="row align-items-center g-4">
          <div class="col-lg-7">
            <p class="hero-kicker mb-3">San Juan Evangelista · Ocaña</p>
            <h1>Desarrollo de un sistema de gestión de lotería mediante Angular</h1>
            <p class="lead mt-3">
              Una aplicación frontend completa que simula la distribución de décimos de la Lotería de Navidad
              entre vendedores ficticios y que, al mismo tiempo, funciona como tutorial práctico del framework.
            </p>
            <p>
              El caso de estudio se inspira en una necesidad de digitalización de la Cofradía de San Juan Evangelista
              de Ocaña, pero todos los vendedores, operaciones e importes son inventados. No existe conexión con sistemas reales.
            </p>
            <div class="d-flex flex-wrap gap-2 mt-4">
              <a routerLink="/dashboard" class="btn btn-sj-primary btn-lg"><i class="bi bi-speedometer2 me-2"></i>Abrir gestión</a>
              <a routerLink="/tutorial" class="btn btn-sj-outline btn-lg"><i class="bi bi-mortarboard me-2"></i>Comenzar tutorial</a>
            </div>
          </div>
          <div class="col-lg-5">
            <figure class="heritage-figure mb-0">
              <img src="assets/images/san-juan-evangelista-ocana.webp" alt="Imagen procesional de San Juan Evangelista de Ocaña" width="800" height="1174">
              <figcaption>
                <span>San Juan Evangelista</span>
                <a href="https://commons.wikimedia.org/wiki/File:San_Juan.png" target="_blank" rel="noopener noreferrer">Fotografía: Adercilla, CC BY 3.0</a>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section class="heritage-strip" aria-label="Identidad del caso de estudio">
        <div><strong>1714</strong><span>Fundación histórica</span></div>
        <div><strong>Grana y blanco</strong><span>Colores tradicionales</span></div>
        <div><strong>Ocaña</strong><span>Contexto del proyecto</span></div>
        @if (store.state(); as state) {
          <div><strong>{{ state.campaign.lotteryNumber }}</strong><span>Número de demostración</span></div>
        }
      </section>

      <section class="section-card campaign-summary mt-4">
        <div>
          <p class="hero-kicker mb-1">Campaña simulada</p>
          <h2 class="h4 mb-1">Gestión clara, trazable y local</h2>
          <p class="mb-0 text-muted-sj">Una herramienta académica inspirada en la organización de una campaña tradicional, sin conexión con sistemas reales.</p>
        </div>
        @if (store.state(); as state) {
          <dl class="campaign-facts mb-0">
            <div><dt>Series</dt><dd>{{ state.campaign.totalSeries }}</dd></div>
            <div><dt>Décimos</dt><dd>{{ state.tickets.length }}</dd></div>
            <div><dt>Venta simulada</dt><dd>{{ state.campaign.salePrice | currency:'EUR':'symbol':'1.0-0' }}</dd></div>
          </dl>
        }
      </section>

      <section class="row g-3 mt-4">
        <div class="col-md-4">
          <div class="section-card h-100">
            <i class="bi bi-boxes fs-2 brand-icon" aria-hidden="true"></i>
            <h2 class="h4 mt-2">Gestión funcional</h2>
            <p>Control de series, asignaciones, ventas simuladas, devoluciones, reasignaciones e indicadores dinámicos.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="section-card h-100">
            <i class="bi bi-journal-code fs-2 brand-icon" aria-hidden="true"></i>
            <h2 class="h4 mt-2">Tutorial integrado</h2>
            <p>Veinte capítulos progresivos explican Angular con ejemplos extraídos del código real de esta aplicación.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="section-card h-100">
            <i class="bi bi-arrow-repeat fs-2 brand-icon" aria-hidden="true"></i>
            <h2 class="h4 mt-2">Estado reactivo</h2>
            <p>Angular Signals actualiza automáticamente importes, porcentajes y contadores cuando cambia un décimo.</p>
            <a routerLink="/tutorial/reactividad-signals">Ver la explicación de Signals</a>
          </div>
        </div>
      </section>
    </div>
  `
})
export class HomeComponent {
  readonly store = inject(LotteryStoreService);
}
