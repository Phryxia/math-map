# Jury 판정법

# 개요

**Jury 판정법(Jury stability criterion)** 은 실계수 다항식의 근이 모두 단위원 안에 있는지를 근을 구하지 않고 계수의 사칙연산만으로 판정하는 방법이다. 표본마다 값을 갱신하는 점화식 $y\_{k+2}=y\_{k+1}-0.5y\_k$ 의 값이 $0$ 으로 가는지는 특성다항식 $z^2-z+0.5$ 의 근의 절댓값이 모두 $1$ 보다 작은지에 달려 있다.

Jury 판정법은 다항식의 차수를 하나씩 줄이는 계산을 되풀이해, 이산시간 계의 안정성을 연속시간의 [Routh–Hurwitz 판정법](routh-hurwitz-criterion.md)과 같은 방식으로 판정한다.

# 직관

점화식 $y\_{k+2}=y\_{k+1}-0.5y\_k$ 를 $y\_0=y\_1=1$ 에서 돌리면 $1$, $1$, $0.5$, $0$, $-0.25$, $-0.25$, $-0.125$, $0$ 으로 부호를 바꾸며 줄어든다. 특성다항식 $z^2-z+0.5$ 의 근은 $(1\pm i)/2$ 이고 절댓값이 $1/\sqrt2$ 이다.

근을 구하지 않고 판정하려고 계수를 뒤집은 다항식 $0.5z^2-z+1$ 을 만든다. 원래 다항식에서 뒤집은 것의 $0.5$ 배를 빼면 $z^2$ 항과 상수항이 함께 사라지고, $z$ 로 나누면 일차식 $0.75z-0.5$ 가 남는다.

일차식의 근 $2/3$ 은 단위원 안에 있다. 첫 다항식의 상수항 $0.5$ 가 최고차 계수 $1$ 보다 작고 줄인 다항식이 안정하므로 처음 다항식도 안정하다. 이 줄이기를 차수마다 되풀이하는 것이 판정법이다.

# 정의

## Schur 안정

실계수 다항식의 근이 모두 열린 단위원판 $\vert z\vert\lt 1$ 안에 있으면 **Schur 안정(Schur stable)** 이라 한다. [선형 점화식](linear-recurrences.md)과 이산시간 계 $x\_{k+1}=Ax\_k$ 가 $0$ 으로 가는 것은 특성다항식이 Schur 안정인 것이다.

## 뒤집은 다항식과 줄인 다항식

다항식을 다음처럼 쓴다.

$$
p(z)=a\_0z^n+a\_1z^{n-1}+\dots+a\_n
$$

계수를 거꾸로 적은 $p^\ast(z)=a\_nz^n+\dots+a\_0=z^np(1/z)$ 를 **뒤집은 다항식(reversed polynomial)** 이라 한다. $a\_0\ne 0$ 일 때 다음 다항식을 **줄인 다항식** 이라 한다.

$$
p\_1(z)=\frac{a\_0p(z)-a\_np^\ast(z)}{z}
$$

분자의 $z^n$ 계수 $a\_0^2-a\_n^2$ 은 남고 상수항 $a\_0a\_n-a\_na\_0$ 은 $0$ 이라 $p\_1$ 은 차수 $n-1$ 의 다항식이다. 직관 절에서 $a\_0=1$, $a\_2=0.5$ 이고 $p\_1=0.75z-0.5$ 다.

# 성질

## Schur–Cohn 줄이기

$\vert a\_n\vert\lt\vert a\_0\vert$ 이면 $p$ 가 Schur 안정인 것과 $p\_1$ 이 Schur 안정인 것은 동치다. $\vert a\_n\vert\ge\vert a\_0\vert$ 이면 근의 곱의 절댓값이 $\vert a\_n/a\_0\vert\ge 1$ 이라 $p$ 는 Schur 안정이 아니다[^1].

증명의 요지. 단위원 위에서 $\vert p^\ast(z)\vert=\vert p(z)\vert$ 이다. $\vert a\_n/a\_0\vert\lt 1$ 이면 단위원 위에서 $\vert(a\_n/a\_0)p^\ast\vert\lt\vert p\vert$ 이므로 [Rouché 정리](rouche-theorem.md)로 $p$ 와 $zp\_1/a\_0=p-(a\_n/a\_0)p^\ast$ 는 단위원 안의 근의 개수가 같다. $zp\_1$ 은 $p\_1$ 보다 단위원 안의 근이 하나 많으므로, $p$ 의 근 $n$ 개가 모두 안에 있는 것과 $p\_1$ 의 근 $n-1$ 개가 모두 안에 있는 것이 같다.

이 줄이기를 $n$ 번 되풀이해 각 단계의 $\vert a\_n\vert\lt\vert a\_0\vert$ 을 확인하는 계산을 표로 적은 것이 **Jury 표(Jury table)** 다[^2].

## 2차의 안정 삼각형

$p(z)=z^2+a\_1z+a\_2$ 가 Schur 안정인 것은 다음 두 조건과 동치다.

$$
\vert a\_2\vert\lt 1,\qquad\vert a\_1\vert\lt 1+a\_2
$$

$(a\_1,a\_2)$ 평면에서 이 영역은 꼭짓점이 $(-2,1)$, $(2,1)$, $(0,-1)$ 인 삼각형이다. 직관 절의 $(a\_1,a\_2)=(-1,0.5)$ 는 $1\lt 1.5$ 라 안에 있다. $z^2-2.1z+1.1=(z-1)(z-1.1)$ 은 $\vert a\_2\vert=1.1$ 이라 밖에 있다.

## 쌍일차 변환

$z=(1+s)/(1-s)$ 는 왼쪽 반평면을 단위원판 안으로 보낸다. $p$ 에 대입하고 $(1-s)^n$ 을 곱한 다항식에 Routh–Hurwitz 판정법을 쓰면 같은 판정이 나온다. Jury 표는 이 변환 없이 계수에서 바로 계산한다.

# 활용

- 디지털 필터. 무한 임펄스 응답 필터의 분모 다항식이 Schur 안정이면 필터가 안정하다. 계수를 양자화한 뒤에도 안정한지 확인할 때 쓴다.
- 표본화된 되먹임 고리. 연속시간 장치를 일정 간격으로 표본화하고 디지털 제어기로 닫은 고리의 특성다항식에 써서, 표본 간격과 이득의 안정 범위를 구한다.
- 시계열 모형. 자기회귀 모형의 계수가 정상성 조건을 만족하는지는 특성다항식의 근이 단위원 밖에 있는지로 정해지므로, 계수를 뒤집은 다항식에 같은 판정을 쓴다.

[^1]: A. Cohn, "Über die Anzahl der Wurzeln einer algebraischen Gleichung in einem Kreise", *Mathematische Zeitschrift* 14 (1922), 110–148.
[^2]: E. I. Jury, *Theory and Application of the z-Transform Method*, Wiley, 1964.

# 연관 문서

## 선수지식

- [Routh–Hurwitz 판정법](routh-hurwitz-criterion.md)

## 더 알아보기

- [Lehmer–Schur 알고리즘](lehmer-schur-algorithm.md)

#complex_analysis #signal_processing
