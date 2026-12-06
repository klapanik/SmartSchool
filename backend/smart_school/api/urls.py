from django.urls import path
from .views import ScheduleView, GradesView, GradeAverageView, QuartersView, QuarterGradesView, SubjectView, AnalyticsView, DaysBeforeHolidays


urlpatterns = [
    path('schedule/', ScheduleView.as_view(), name='schedule'),
    path('grades/', GradesView.as_view(), name='grades'),
    path('grades/average/', GradeAverageView.as_view(), name='average'),
    path('quarters/', QuartersView.as_view(), name='quarters'),
    path('quarters/grades/', QuarterGradesView.as_view(), name='quarters_grades'),
    path('subjects/', SubjectView.as_view(), name='subjects'),
    path('analytics/', AnalyticsView.as_view(), name='analytics'),
    path('days_before_holidays/', DaysBeforeHolidays.as_view(), name='days_before_holidays'),
]
