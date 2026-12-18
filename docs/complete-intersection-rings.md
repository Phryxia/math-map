# 완전교차환

# 개요

**완전교차환(complete intersection ring)** 은 [다항식환](polynomial-rings.md)을 방정식들로 나눈 환 가운데, 방정식의 개수가 줄어드는 차원과 같은 것이다. 3 차원 공간에서 방정식 두 개로 곡선을 자르면 차원이 $3$ 에서 $1$ 로 두 개 줄어 방정식 수와 같다. 꼬인 삼차곡선은 1 차원이지만 그 위에서 $0$ 이 되는 다항식 전체를 만들려면 방정식 세 개가 있어야 하므로 이 조건을 만족하지 않는다. 완전교차환은 이런 곡선과 곡면의 환을 가려내고, 그 환의 호몰로지 불변량을 방정식의 개수만으로 계산한다.

# 직관

[정칙 국소환](regular-local-rings.md) $A$ 에서 원소 하나로 나눈 몫 $A/(f)$ 의 자유분해를 구한다. $f$ 가 영인자가 아니므로 다음 열이 [완전열](exact-sequences.md)이다.

$$
0\to A\xrightarrow{f}A\to A/(f)\to 0
$$

분해의 길이가 $1$ 이고 각 항의 순위가 $1$ 이다. 원소 둘로 나눈 $A/(f_1,f_2)$ 에서는 관계를 하나 더 찾아야 한다. $f_1\cdot f_2-f_2\cdot f_1=0$ 이라는 관계가 있고, $f_1,f_2$ 가 정칙열이면 관계는 이것뿐이다. 그래서 분해가 순위 $1,2,1$ 로 끝난다.

원소 $c$ 개로 나누면 관계들이 교대곱의 형태로만 생기고 $p$ 번째 항의 순위가 $\binom{c}{p}$ 다. 분해의 길이가 $c$ 로 끝나므로 몫환의 사영차원이 $c$ 이고, 마지막 항의 순위가 $1$ 이라 Gorenstein 조건이 따라온다. 나누는 원소가 정칙열이 아니면 관계가 교대곱 밖에서도 생겨 분해가 길어지고, 이 차이가 부류를 가른다.

# 정의

$(R,\mathfrak m)$ 를 Noether 국소환, $\widehat R$ 를 $\mathfrak m$ 진 완비화라 한다. 정칙 국소환 $A$ 와 $A$ 정칙열 $f_1,\dots,f_c$ 가 있어 다음 동형이 성립하면 $R$ 를 **완전교차환(complete intersection ring)** 이라 한다.

$$
\widehat R\cong A/(f_1,\dots,f_c)
$$

$A$ 의 차원을 가장 작게 골랐을 때의 $\dim A-\dim R$ 를 $R$ 의 **여차원(codimension)** 이라 한다.

$R=k\lbrack\lbrack x,y\rbrack\rbrack/(xy)$ 는 이미 완비이고, $A=k\lbrack\lbrack x,y\rbrack\rbrack$ 에서 $xy$ 가 영인자가 아니므로 여차원 $1$ 인 완전교차환이다. $k\lbrack\lbrack x,y\rbrack\rbrack/(x^2,xy)$ 는 $\mathfrak m$ 의 모든 원소가 영인자여서 깊이가 $0$ 이고, 성질 절의 포함 관계에 따라 완전교차환이 아니다.

## 등급 완전교차

등급환 $S=k\lbrack x_0,\dots,x_n\rbrack$ 와 동차 정칙열 $f_1,\dots,f_c$ 에 대해 $S/(f_1,\dots,f_c)$ 를 **등급 완전교차(graded complete intersection)** 라 한다. $\mathbb P^2$ 의 [원뿔곡선](conic-sections.md) $xz=y^2$ 의 좌표환 $k\lbrack x,y,z\rbrack/(xz-y^2)$ 가 $c=1$ 인 예다. 등급 완전교차는 사영공간에서 여차원 $c$ 인 부분다양체의 아이디얼이 동차식 $c$ 개로 생성되는 경우이고, [집합론적 완전교차](set-theoretic-complete-intersection.md)는 아이디얼이 아니라 영점집합만 일치하면 되는 약한 조건이다.

# 성질

## 여차원과 완비화

$A$ 의 차원을 $\widehat R$ 의 극대 아이디얼의 최소 생성원 개수와 같게 고르면, $c=\dim A-\dim R$ 는 $A$ 의 선택에 의존하지 않는다. 정의가 완비화를 거치는 것은 Cohen 구조정리(Cohen structure theorem) 때문이다. 완비 Noether 국소환은 정칙 국소환의 몫으로 쓸 수 있지만 완비화하지 않은 국소환은 그렇지 않을 수 있다.

## 부류의 포함 관계

정칙 국소환은 $c=0$ 인 완전교차환이다. 완전교차환은 [Gorenstein 환](gorenstein-rings.md)이고, Gorenstein 환은 [Cohen–Macaulay 환](cohen-macaulay-rings.md)이다. 두 포함 모두 진포함이다.

$R=A/(f_1,\dots,f_c)$ 의 $A$ 위 자유분해는 [Koszul 복합체](koszul-complex.md) $K_\bullet(f_1,\dots,f_c)$ 이고, 이 복합체의 쌍대가 차수를 뒤집은 자기 자신이므로 $R$ 의 유형이 $1$ 이다. Cohen–Macaulay 환에서 유형이 $1$ 이라는 것이 Gorenstein 조건이다. 역은 성립하지 않는다. 유형이 $1$ 이지만 정칙 국소환을 정칙열로 나눈 몫으로 쓸 수 없는 환이 있다.

## Betti 수의 증가

$R$ 가 완전교차환이면 유한생성 $R$ 가군 $M$ 의 Betti 수 $\beta_i(M)=\dim_k\mathrm{Tor}^R_i(M,k)$ 는 충분히 큰 $i$ 에서 짝수 차수와 홀수 차수마다 차수 $c-1$ 이하의 다항식 하나로 주어진다[^1].

Gulliksen 정리에 따르면, $R$ 가 완전교차환일 때 모든 유한생성 가군의 Poincaré 급수, 곧 $\beta_i(M)t^i$ 를 모든 $i$ 에 걸쳐 더한 급수가 유리함수이고 분모가 $(1-t^2)^c$ 를 나눈다.

증명은 $\mathop{\mathrm{Ext}}\nolimits_R^\ast(M,k)$ 에 변수가 $c$ 개인 다항식환이 작용하고 그 작용에 대해 유한생성이라는 데서 나온다. 이 작용의 생성원을 Eisenbud 작용소라 한다.

거꾸로, $R$ 가 완전교차환일 필요충분조건은 잉여체 $k$ 의 Betti 수가 $i$ 의 다항식으로 유계라는 것이다. 모든 유한생성 가군의 Poincaré 급수가 유리함수라는 성질만으로는 완전교차성이 따라오지 않는다[^2].

## 특이점의 판정

$R$ 가 완전교차환일 필요충분조건은 André–Quillen 호몰로지 $D_n(k\mid R;k)$ 가 $n\ge 3$ 에서 소멸한다는 것이다. $n\ge 2$ 에서 소멸하면 정칙환이다. 정칙환과 완전교차환은 이 호몰로지가 소멸하기 시작하는 차수로 갈린다.

여차원 $1$ 의 완전교차환은 초곡면환 $A/(f)$ 다. 초곡면환에서는 [행렬](matrices.md) 인수분해 덕분에 극대 Cohen–Macaulay 가군의 무한 자유분해가 주기 $2$ 로 반복되고, 이 가군들의 [국소 코호몰로지](local-cohomology.md)는 꼭대기 차수에서만 0 이 아니다.

# 활용

- 대수기하에서 사영 다양체가 등급 완전교차이면 차수와 산술 종수가 정의 방정식의 차수만으로 계산된다. $\mathbb P^n$ 에서 차수 $d_1,\dots,d_c$ 인 방정식으로 정의한 완전교차의 표준층은 $\mathcal O(d_1+\cdots+d_c-n-1)$ 이고, 이 공식이 Calabi–Yau 초곡면의 차수 조건을 준다.
- 변형 이론에서 고립 완전교차 특이점은 장애 없는 변형을 갖는다. versal 변형 공간이 매끄러워 특이점 해소와 모듈라이 계산의 출발점이 된다.
- 가환대수의 호몰로지 추측 가운데 여러 개가 완전교차환에서 먼저 풀렸다. 완전교차환에서는 Betti 수가 다항식으로 늘고 계산이 Koszul 복합체로 환원되기 때문이다.

[^1]: L. Avramov, Infinite Free Resolutions, in: Six Lectures on Commutative Algebra, Birkhäuser, 1998, 8 장.

[^2]: L. Avramov, Local rings over which all modules have rational Poincaré series, Journal of Pure and Applied Algebra 91 (1994), 29-48.

# 연관 문서

## 선수지식

- [Gorenstein 환](gorenstein-rings.md)

## 더 알아보기

- [집합론적 완전교차](set-theoretic-complete-intersection.md)

#ring_theory #algebra #algebraic_topology
