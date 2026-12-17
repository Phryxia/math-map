# 콤팩트 작용소

# 개요

**콤팩트 작용소(compact operator)** 는 무한차원 공간에서 작동하지만 유한차원 [행렬](matrices.md)처럼 다룰 수 있는 선형작용소다. 함수 $f$ 를 적분 $\int_0^x f(t)\thinspace dt$ 로 보내는 작용소는 무한히 많은 함수에 작용하는데도, [고윳값](eigenvalues.md)을 구하거나 방정식 $u-Ku=g$ 를 푸는 데 행렬의 방법이 그대로 통한다. 함수를 곱하기만 하는 작용소나 항등작용소에서는 이런 방법이 통하지 않는다. 콤팩트 작용소는 크기가 유계인 함수들을 비교적 작은 집합으로 모으는 작용소로 정의되고, 그 조건 아래에서 유한차원의 고윳값 이론이 성립한다.

# 직관

유한차원에서 자기수반 행렬은 고유벡터로 된 직교기저를 준다. 무한차원에서도 같은 결론이 성립하는지 [Hilbert 공간](hilbert-spaces.md) $L^2\lbrack 0,1\rbrack$ 의 작용소 $(Mf)(x)=xf(x)$ 로 확인한다. 이 작용소는 자기수반이고 노름이 $1$ 이다.

$xf(x)=\lambda f(x)$ 를 풀면 $x\neq\lambda$ 인 모든 점에서 $f(x)=0$ 이고, 한 점만 빼고 $0$ 인 함수는 $L^2$ 에서 영원소다. 고유벡터가 하나도 없다. 유한차원에서 고윳값의 존재를 주던 논법은 $\langle Af,f\rangle$ 를 단위구에서 최대화하는 수열을 잡고 수렴 부분열을 뽑는 것인데, 무한차원 단위구에서는 부분열이 약하게만 수렴하고 그 극한의 노름이 $1$ 보다 작아질 수 있다.

최대화 수열에서 실제로 수렴하는 부분열을 뽑으려면 작용소가 단위구를 상대콤팩트 집합으로 보내야 한다. 그러면 $Af_n$ 에 수렴 부분열이 있고, 그 극한이 최댓값을 실현하는 고유벡터가 된다.

적분작용소가 이 조건을 만족한다. 핵 $k$ 가 연속일 때 $(Kf)(x)=\int_0^1k(x,y)f(y)\thinspace dy$ 의 상은 $\Vert f\Vert\le 1$ 에서 균등유계이고 [균등연속](uniform-continuity.md)이므로, [Arzelà–Ascoli 정리](arzela-ascoli.md)로 상대콤팩트다. 곱셈작용소와 달리 적분작용소에서는 고유함수 전개가 나온다.

# 정의

## 콤팩트 작용소

[Banach 공간](banach-spaces.md) 사이의 유계 선형작용소 $T\colon X\to Y$ 가 $X$ 의 단위구의 상 $T(B_X)$ 의 폐포가 $Y$ 에서 [콤팩트](compactness.md)이면 $T$ 를 **콤팩트 작용소**라 한다. 동치인 조건으로, 유계 수열 $x_n$ 마다 $Tx_n$ 이 수렴 부분열을 갖는다.

- 직관 절의 연속 핵 적분작용소 $K$ 는 Arzelà–Ascoli 정리로 콤팩트다. 개요의 $f\mapsto\int_0^x f(t)\thinspace dt$ 는 핵이 $y\le x$ 에서 $1$, 그 밖에서 $0$ 인 경우이고, 상이 $\Vert f\Vert\le 1$ 에서 균등유계이고 $\vert Kf(x)-Kf(x')\vert\le\vert x-x'\vert^{1/2}$ 이므로 역시 콤팩트다.
- $\ell^2$ 의 항등작용소는 콤팩트가 아니다. 표준기저 $e_n$ 은 유계이지만 $\Vert e_n-e_m\Vert=\sqrt2$ 라 수렴 부분열이 없다. 직관 절의 곱셈작용소 $M$ 도 콤팩트가 아니다.

## 유한계수 작용소

상이 유한차원인 유계작용소를 **유한계수 작용소(finite-rank operator)** 라 한다.

- Hilbert 공간에서 $f\mapsto\langle f,g\rangle h$ 는 상이 $h$ 가 생성하는 $1$ 차원 공간이므로 유한계수 작용소다.
- $\ell^2$ 에서 $D(x_n)=(x_n/n)$ 의 처음 $N$ 좌표만 남긴 $D_N$ 은 유한계수 작용소이고 $\Vert D-D_N\Vert=1/(N+1)$ 이다.

# 성질

## 유계성과 유한계수 근사

상대콤팩트 집합이 유계이므로 콤팩트 작용소는 유계다. 역은 성립하지 않고, $\ell^2$ 의 항등작용소가 그 예다. 유한계수 작용소는 유계집합을 유한차원 공간의 유계집합으로 보내므로 콤팩트다.

Hilbert 공간에서는 역도 성립한다. $T$ 가 콤팩트이면 유한계수 작용소 $T_n$ 이 있어 $\Vert T-T_n\Vert\to 0$ 이다. $T_n=P_nT$ 로 두면 되고 $P_n$ 은 처음 $n$ 개 특이벡터가 생성하는 부분공간 위로 내리는 사영이다. 정의의 $D$ 는 $D_N$ 의 극한이다.

일반 Banach 공간에서는 이 근사가 성립하지 않는 예가 있다(Enflo)[^1]. 이 근사가 성립하는 공간을 [근사 성질](approximation-property.md)을 갖는 공간이라 한다.

## 닫힌 아이디얼

콤팩트 작용소 전체 $\mathcal K(X)$ 는 [유계 작용소](bounded-operators.md) 대수의 닫힌 양쪽 아이디얼이다. 합과 스칼라배가 콤팩트이고, $T$ 가 콤팩트이고 $S$ 가 유계이면 $ST$ 와 $TS$ 가 콤팩트이며, 노름 수렴하는 콤팩트 작용소의 극한이 콤팩트다.

증명은 두 부분이다. 아이디얼 성질은 유계작용소가 상대콤팩트 집합을 상대콤팩트 집합으로 보낸다는 것에서 나온다. 폐성은 $\Vert T-T_n\Vert\lt\varepsilon$ 일 때 $T(B_X)$ 가 상대콤팩트 집합 $T_n(B_X)$ 의 $\varepsilon$ 근방에 들어가므로 전유계라는 것에서 나온다.

## 스펙트럼

$T$ 가 무한차원 공간의 콤팩트 작용소이면 $0$ 이 스펙트럼에 속한다. $0$ 이 아닌 스펙트럼의 점은 모두 고윳값이고, 각 고윳값의 고유공간은 유한차원이며, 고윳값 전체는 $0$ 으로만 집적할 수 있다. 따라서 스펙트럼은 $0$ 과 $0$ 으로 수렴하는 고윳값 수열로 이루어진다.

## 자기수반 작용소의 대각화

$T$ 가 Hilbert 공간의 자기수반 콤팩트 작용소이면 고유벡터로 된 정규직교기저 $e_n$ 이 있고 다음 전개가 성립한다.

$$
Tf=\sum\lambda_n\langle f,e_n\rangle e_n
$$

합은 모든 $n$ 에 걸치고, $\lambda_n$ 은 실수이며 $\lambda_n\to 0$ 이다.

증명은 $\vert\langle Tf,f\rangle\vert$ 를 단위구에서 최대화하는 수열을 잡는 데서 시작한다. 그러면 콤팩트성으로 수렴 부분열이 있고 그 극한이 고유벡터 $e_1$ 이며 고윳값의 절댓값이 $\Vert T\Vert$ 다. $e_1$ 의 직교여공간이 $T$ 로 보존되므로 그 위에서 같은 논법을 되풀이한다. 절댓값이 $\varepsilon$ 이상인 고윳값이 무한히 많으면 그 정규직교 고유벡터 $e_n$ 의 상 $\lambda_ne_n$ 들이 서로 $\sqrt2\thinspace\varepsilon$ 이상 떨어져 상대콤팩트성에 어긋나므로 $\lambda_n\to 0$ 이다.

이것이 [스펙트럼 정리](spectral-theorem.md)의 콤팩트 작용소 판본이고, 유한차원 자기수반 행렬의 대각화를 콤팩트 작용소로 확장한다. 정의의 $D$ 는 $e_n$ 을 고유벡터, $1/n$ 을 고윳값으로 갖는다.

## Fredholm 대안

Fredholm 대안(Fredholm alternative)은 이렇다. $T$ 가 콤팩트이면 $I-T$ 의 핵과 여핵이 유한차원이고 차원이 같다. 따라서 $(I-T)f=g$ 는 모든 $g$ 에 대해 유일한 해를 갖거나, 동차 방정식 $(I-T)f=0$ 이 유한차원의 비자명한 해공간을 갖는다. 두 경우만 있고 둘이 동시에 일어나지 않는다.

곧 $I-T$ 는 지표 $0$ 인 [Fredholm 작용소](fredholm-operators.md)다.

# 활용

- [Schatten 아이디얼](schatten-ideals.md)은 콤팩트 작용소를 특이값 수열의 감소 속도로 나누고, 그 가운데 추적류(trace class)에서 대각합이 정의된다.
- [Sturm–Liouville 이론](sturm-liouville.md)에서 미분작용소의 역이 연속 핵을 갖는 적분작용소이므로 콤팩트이고, 자기수반 대각화가 고유함수의 완전성을 준다.
- 유계 영역에서 [Sobolev 공간](sobolev-spaces.md)의 매입 $H^1\to L^2$ 는 Rellich–Kondrachov 정리(Rellich–Kondrachov theorem)로 콤팩트이며, 이것이 타원형 방정식의 변분해에서 약수렴을 강수렴으로 올리는 데 쓰인다.
- [Schauder 고정점 정리](schauder-fixed-point.md)와 [Leray–Schauder 차수](leray-schauder-degree.md)는 사상의 콤팩트성을 가정해 [Brouwer 고정점 정리](brouwer-fixed-point.md)를 무한차원으로 확장한다.
- [Peter–Weyl 정리](peter-weyl.md)의 증명에서 [합성곱](convolution.md)작용소가 콤팩트 자기수반이므로 유한차원 표현의 직합 분해가 나온다.

[^1]: A. Pietsch, *History of Banach Spaces and Linear Operators*, Birkhäuser, 2007. 근사 성질을 갖지 않는 Banach 공간의 예와 Enflo 의 구성이 있다.

# 연관 문서

## 선수지식

- [콤팩트성](compactness.md)
- [유계 작용소](bounded-operators.md)

## 더 알아보기

- [Schatten 아이디얼](schatten-ideals.md)
- [Nyström 법](nystrom-method.md)
- [근사 성질](approximation-property.md)

#functional_analysis #analysis #linear_algebra
