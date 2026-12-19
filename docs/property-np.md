# Nₚ 성질

# 개요

**$N_p$ 성질(property $N_p$)** 은 사영공간에 묻힌 곡선의 방정식이 이차식으로 생성되고, 그 방정식 사이의 관계도 처음 $p$ 단계까지 일차식으로 적힌다는 조건이다. 같은 [타원곡선](elliptic-curves.md)을 사영평면에 묻으면 삼차식 하나가 방정식이고, $3$ 차원 사영공간에 묻으면 이차식 둘, $4$ 차원에 묻으면 이차식 다섯이 방정식이다. 더 높은 차원에 묻을수록 방정식과 그 관계가 낮은 차수로 내려온다.

Green 의 $2g+1+p$ 정리는 곡선의 종수와 묻는 데 쓴 인자의 차수만으로 몇 단계까지 일차식인지를 정한다.

# 직관

타원곡선 $E$ 위의 차수 $d\ge 3$ 인 인자 $D$ 에 대해 공간 $L(D)$ 는 [Riemann–Roch 정리](riemann-roch.md)에 따라 $d$ 차원이다. 그 기저 $f_0,\dots,f_{d-1}$ 로 점 $P$ 를 $(f_0(P):\cdots:f_{d-1}(P))$ 에 보내 $E$ 를 $\mathbb P^{d-1}$ 에 묻는다. 방정식을 찾으려면 좌표 $x_0,\dots,x_{d-1}$ 의 $k$ 차식 가운데 $E$ 위에서 $0$ 인 것을 센다.

$k$ 차식은 $\binom{d-1+k}{k}$ 개의 단항식으로 적힌다. $x_i$ 에 $f_i$ 를 넣으면 $k$ 차식은 $L(kD)$ 의 원소가 되고, $L(kD)$ 는 $dk$ 차원이다. 이 대입이 전사이면 $E$ 위에서 $0$ 인 $k$ 차식은 $\binom{d-1+k}{k}-dk$ 차원이다.

$d=3$ 이면 이차식은 $6-6=0$ 차원이고 삼차식은 $10-9=1$ 차원이다. 방정식은 삼차식 하나다. $d=4$ 이면 이차식이 $10-8=2$ 차원이고, 두 이차식 $q_1,q_2$ 가 $E$ 를 정한다. 두 방정식 사이에는 $q_2\cdot q_1-q_1\cdot q_2=0$ 이라는 관계가 있고, 그 계수 $q_2$, $-q_1$ 은 일차식이 아니라 이차식이다.

$d=5$ 이면 이차식이 $15-10=5$ 차원이고, 다섯 이차식 사이에는 일차식 계수의 관계가 다섯 개 있다. $d$ 가 하나 커질 때마다 일차식 계수로 적히는 관계의 단계가 하나씩 늘어난다. 그 단계의 수가 $N_p$ 성질의 $p$ 다.

# 정의

## 단면환과 Betti 수

$C$ 를 종수 $g$ 인 매끄러운 사영곡선, $D$ 를 $C$ 를 $\mathbb P^r$ 에 묻는 인자, $V=L(D)$, $r+1=\dim V$ 라 하자. $S=k\lbrack x_0,\dots,x_r\rbrack$ 은 $V$ 의 기저를 변수로 둔 다항식환이고, 차수가 있는 다음 $S$ 가군을 $D$ 의 **단면환(section ring)** 이라 한다.

$$
R_D=\bigoplus L(kD)
$$

직합은 $k\ge0$ 에 걸친다. $R_D$ 의 차수가 있는 Betti 수 $\beta_{i,j}(R_D)$ 는 [Hilbert syzygy 정리](hilbert-syzygy-theorem.md)의 정의를 따른다. 최소 자유 분해의 $i$ 단계 생성원 가운데 차수가 $j$ 인 것의 개수다.

## Nₚ 성질

$S\to R_D$ 가 전사일 때 $D$ 가 **$N_0$ 성질** 을 만족한다고 한다. 이때 $R_D$ 는 $S/I_C$ 이고 $I_C$ 는 $C$ 위에서 $0$ 인 다항식의 아이디얼이다. 이 조건을 사영 정규(projectively normal)라고도 한다.

$p\ge 1$ 에 대해 $D$ 가 $N_0$ 를 만족하고, $1\le i\le p$ 와 $j\ne i+1$ 에서 언제나 $\beta_{i,j}(R_D)=0$ 이면 $D$ 가 **$N_p$ 성질** 을 만족한다고 한다.

곧 최소 자유 분해의 $1$ 단계부터 $p$ 단계까지가 $S(-i-1)$ 의 직합이다. $N_1$ 은 $I_C$ 가 이차식으로 생성된다는 뜻이다.

[Castelnuovo–Mumford 정칙성](castelnuovo-mumford-regularity.md)은 $\beta_{i,j}\ne 0$ 인 곳의 $j-i$ 가운데 가장 큰 값이다. $N_p$ 는 처음 $p$ 단계의 $j-i$ 가 모두 $1$ 이라는 조건이다.

## 타원곡선의 예

직관 절의 세 경우 $d=3,4,5$ 의 최소 자유 분해는 차례로 다음 세 열이다.

$$
\begin{gathered}
0\to S(-3)\to S\cr
0\to S(-4)\to S(-2)^{2}\to S\cr
0\to S(-5)\to S(-3)^{5}\to S(-2)^{5}\to S
\end{gathered}
$$

$d=3$ 은 $1$ 단계가 $S(-3)$ 이라 $N_0$ 만 만족한다. $d=4$ 는 $1$ 단계가 선형이고 $2$ 단계의 $S(-4)$ 에서 $j-i=2$ 라서 $N_1$ 까지 만족한다.

$d=5$ 의 다섯 이차식은 일차식을 성분으로 하는 $5\times 5$ 반대칭 행렬의 $4\times 4$ Pfaffian 이다. 분해가 $2$ 단계까지 선형이라 $N_2$ 까지 만족한다[^1].

# 성질

## 2g+1+p 정리

종수 $g$ 인 곡선 위의 인자 $D$ 의 차수가 $2g+1+p$ 이상이면 $D$ 는 $N_p$ 를 만족한다[^2].

이것을 Green 의 $2g+1+p$ 정리(Green's $2g+1+p$ theorem)라 한다. $p=0$ 은 차수 $2g+1$ 이상이면 사영 정규라는 Castelnuovo 와 Mumford 의 정리이고, $p=1$ 은 차수 $2g+2$ 이상이면 아이디얼이 이차식으로 생성된다는 Fujita 와 Saint-Donat 의 정리다.

$g=1$ 에서 범위는 $d\ge 3+p$ 다. 타원곡선의 예에서 차수 $p+3$ 의 인자는 $N_{p+1}$ 을 만족하지 않으므로 범위를 줄일 수 없다.

증명은 아래 Koszul 코호몰로지로 옮기는 데서 시작한다. 그러면 $N_p$ 는 $i\le p$, $q\ge 2$ 에서 $K_{i,q}(C,D)=0$ 이라는 조건이다. 평가 사상 $V\otimes\mathcal O_C\to\mathcal O_C(D)$ 의 핵인 [벡터다발](vector-bundles.md) $M$ 을 두면 $K_{i,q}$ 는 $H^1(\bigwedge^{i+1}M\otimes\mathcal O_C((q-1)D))$ 의 부분공간이 된다. 차수 조건에서 이 코호몰로지가 $0$ 이 된다.

## Koszul 코호몰로지

$K_{p,q}(C,D)$ 는 다음 복합체의 가운데 항의 코호몰로지다.

$$
\bigwedge^{p+1}V\otimes L((q-1)D)\to\bigwedge^{p}V\otimes L(qD)\to\bigwedge^{p-1}V\otimes L((q+1)D)
$$

사상은 쐐기곱에서 벡터 하나를 빼고 그 벡터를 함수에 곱하는 다음 식이다.

$$
\begin{gathered}
v_1\wedge\cdots\wedge v_p\otimes f\cr
\mapsto\sum(-1)^{i+1}\thinspace v_1\wedge\cdots\wedge\widehat{v_i}\wedge\cdots\wedge v_p\otimes v_if
\end{gathered}
$$

합은 $i=1,\dots,p$ 에 걸친다.

이 코호몰로지의 차원은 Betti 수와 같다. 곧 $\dim K_{p,q}(C,D)=\beta_{p,p+q}(R_D)$ 이다[^3].

증명은 잉여체 $k=S/(x_0,\dots,x_r)$ 의 자유 분해인 [Koszul 복합체](koszul-complex.md)에서 시작한다. 여기에 $R_D$ 를 텐서곱하면 차수 $p+q$ 부분이 위 복합체다. 그래서 그 코호몰로지는 $\mathop{\mathrm{Tor}}\nolimits^S_p(R_D,k)$ 의 차수 $p+q$ 성분이고, 이 차원이 Betti 수 $\beta_{p,p+q}$ 다.

따라서 $D$ 가 $N_p$ 를 만족할 필요충분조건은 $0\le i\le p$, $q\ge 2$ 에서 $K_{i,q}(C,D)=0$ 이라는 것이다. Betti 수를 자유 분해 없이 곡선 위의 함수 공간만으로 계산할 수 있다.

## Green 추측

$C$ 가 초타원곡선이 아니면 표준인자 $K$ 가 $C$ 를 $\mathbb P^{g-1}$ 에 묻는다. $g\ge 4$ 일 때 $C$ 의 **Clifford 지수(Clifford index)** 는 다음 값이다.

$$
\mathrm{Cliff}(C)=\min\lbrace\deg F-2(\ell(F)-1):\ell(F)\ge 2,\ \ell(K-F)\ge 2\rbrace
$$

[Clifford 정리](clifford-theorem.md)에 따라 $\mathrm{Cliff}(C)\ge 0$ 이고, 등호는 초타원곡선일 때만 성립한다.

**Green 추측(Green's conjecture)** 은 $K$ 가 $N_p$ 를 만족할 필요충분조건이 $p\lt\mathrm{Cliff}(C)$ 라는 진술이다. $p\ge\mathrm{Cliff}(C)$ 이면 $N_p$ 가 성립하지 않는다는 쪽은 Green 과 Lazarsfeld 가 증명했다[^2]. 반대쪽은 Voisin 이 각 종수의 일반적인 곡선에 대해 증명했다[^4].

$p=1$ 은 Petri 정리(Petri's theorem)다. 이 정리에 따르면 표준 곡선의 아이디얼이 이차식으로 생성될 필요충분조건은 $C$ 가 사영직선으로 가는 차수 $3$ 의 사상을 갖지 않고 평면 오차곡선도 아니라는 것, 곧 $\mathrm{Cliff}(C)\ge 2$ 다.

# 활용

- Gonality 추측. 차수가 충분히 큰 $D$ 에서 $K_{p,1}(C,D)$ 가 $0$ 이 되기 시작하는 $p$ 로 곡선의 gonality 가 정해진다는 Green–Lazarsfeld 의 gonality 추측(gonality conjecture)을 Ein 과 Lazarsfeld 가 증명했다[^5]. gonality 는 곡선에서 사영직선으로 가는 상수가 아닌 사상의 가장 작은 차수다.
- 고차원 다양체. 차원 $n$ 인 매끄러운 사영다양체 $X$ 의 표준인자 $K_X$ 와 매우 풍부한(very ample) 인자 $A$ 에 대해 $K_X$ 에 $A$ 의 $n+1+p$ 배를 더한 인자가 $N_p$ 를 만족한다[^6]. 곡선의 $2g+1+p$ 정리를 고차원으로 옮긴 꼴이다.
- 표준 곡선의 방정식. Petri 정리로 Clifford 지수가 $2$ 이상인 곡선은 표준 사상의 상이 이차 초곡면들의 교집합이다.

[^1]: D. Eisenbud, *The Geometry of Syzygies*, Graduate Texts in Mathematics 229, Springer, 2005, 6 장과 8 장.

[^2]: M. Green, "Koszul cohomology and the geometry of projective varieties", *Journal of Differential Geometry* 19 (1984), 125–171. Green–Lazarsfeld 의 결과는 같은 논문의 부록이다.

[^3]: R. Lazarsfeld, "A sampling of vector bundle techniques in the study of linear series", *Lectures on Riemann Surfaces*, World Scientific, 1989, 500–559.

[^4]: C. Voisin, "Green's generic syzygy conjecture for curves of even genus lying on a K3 surface", *Journal of the European Mathematical Society* 4 (2002), 363–404. 홀수 종수는 C. Voisin, "Green's canonical syzygy conjecture for generic curves of odd genus", *Compositio Mathematica* 141 (2005), 1163–1190.

[^5]: L. Ein, R. Lazarsfeld, "The gonality conjecture on syzygies of algebraic curves of large degree", *Publications Mathématiques de l'IHÉS* 122 (2015), 301–313.

[^6]: L. Ein, R. Lazarsfeld, "Syzygies and Koszul cohomology of smooth projective varieties of arbitrary dimension", *Inventiones Mathematicae* 111 (1993), 51–67.

# 연관 문서

## 선수지식

- [Castelnuovo–Mumford 정칙성](castelnuovo-mumford-regularity.md)
- [Riemann–Roch 정리](riemann-roch.md)

## 더 알아보기

아직 연결한 문서가 없다.

#ring_theory #algebra #complex_analysis
