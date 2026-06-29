import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AuthService } from '../../../../core/auth.service';
import { DashboardApiService } from '../../services/dashboard-api.service';
import { DashboardUser } from '../../models/dashboard';
import * as Plotly from 'plotly.js-dist-min';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  @ViewChild('donutChart', { static: false }) private donutChart!: ElementRef<HTMLDivElement>;
  @ViewChild('barChart', { static: false }) private barChart!: ElementRef<HTMLDivElement>;

  chartDonut: any[] = [];
  chartBar: any[] = [];
  tableUsers: DashboardUser[] = [];
  loading = true;
  error: string | null = null;

  donutData: any[] = [];
  donutLayout: any = {};
  barData: any[] = [];
  barLayout: any = {};

  constructor(
    private authService: AuthService,
    private dashboardApi: DashboardApiService
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.dashboardApi.getDashboard().subscribe({
      next: response => {
        this.chartDonut = response.chartDonut || [];
        this.chartBar = response.chartBar || [];
        this.tableUsers = response.tableUsers || [];
        this.buildCharts();
        this.loading = false;
      },
      error: err => {
        console.error('Dashboard request failed:', err);
        this.error = 'Unable to load dashboard data. Please try again later.';
        this.loading = false;
      }
    });
  }

  buildCharts(): void {
    const donutLabels = this.chartDonut.map(item => item.label ?? item.name ?? 'Item');
    const donutValues = this.chartDonut.map(item => item.value ?? item.y ?? 0);

    this.donutData = [
      {
        values: donutValues,
        labels: donutLabels,
        type: 'pie',
        hole: 0.55,
        marker: {
          colors: ['#4e73df', '#1cc88a', '#36b9cc', '#f6c23e', '#e74a3b']
        }
      }
    ];

    this.donutLayout = {
      margin: { t: 10, b: 10, l: 10, r: 10 },
      showlegend: true,
      legend: { orientation: 'h', x: 0.1, y: -0.1 }
    };

    const barX = this.chartBar.map(item => item.label ?? item.name ?? `Item ${item.id ?? ''}`);
    const barY = this.chartBar.map(item => item.value ?? item.y ?? 0);

    this.barData = [
      {
        x: barX,
        y: barY,
        type: 'bar',
        marker: { color: '#4e73df' }
      }
    ];

    this.barLayout = {
      margin: { t: 20, b: 40, l: 40, r: 20 },
      xaxis: { tickangle: -45 },
      yaxis: { title: 'Value' },
      bargap: 0.3
    };

    setTimeout(() => this.renderCharts());
  }

  renderCharts(): void {
    if (this.donutChart?.nativeElement && this.donutData.length) {
      Plotly.react(this.donutChart.nativeElement, this.donutData, this.donutLayout, { responsive: true });
    }

    if (this.barChart?.nativeElement && this.barData.length) {
      Plotly.react(this.barChart.nativeElement, this.barData, this.barLayout, { responsive: true });
    }
  }

  logout(): void {
    this.authService.logout();
  }
}
