# Pila–Wilkie 정리

# 개요

**Pila–Wilkie 정리(Pila–Wilkie theorem)** 는 [o-최소 구조](o-minimality.md)에서 정의 가능한(definable) 집합에서 대수적인 부분을 떼어 내면, 남은 부분에서 모든 좌표가 유리수이고 높이가 $T$ 이하인 점이 $T$ 의 어떤 양수 거듭제곱보다도 적다는 정리다. 분자와 분모의 절댓값이 $T$ 이하인 유리점은 직선 $y=x$ 위에 $T^2$ 규모로 있지만, 곡선 $y=2^x$ 위에는 $2\log_2T$ 개 남짓뿐이다. 정리는 이 차이가 곡선이 대수방정식의 해집합인지 아닌지에서 온다고 말한다.

# 직관

곡선 $y=2^x$ 위에서 두 좌표가 모두 유리수인 점을 찾는다. $x$ 가 정수 $n$ 이면 $(n,2^n)$ 이 그런 점이고, $x$ 가 정수가 아닌 유리수이면 $2^x$ 가 [무리수](irrational-numbers.md)이므로 그런 점은 없다. $x=p/q$ 가 기약분수이고 $q\ge 2$ 일 때 $2^{p/q}=a/b$ 라면, 양변을 $q$ 제곱해 $2^p b^q=a^q$ 를 얻는다. 양변에서 $2$ 의 지수를 견주면 $q$ 가 $p$ 를 나눠야 하므로 모순이다. $n$ 이 음수이면 $2^n=1/2^{-n}$ 이다.

두 좌표의 분자와 분모의 절댓값을 $T$ 이하로 제한하면 남는 점은 $2^{\vert n\vert}\le T$ 인 $(n,2^n)$ 뿐이고, 개수는 $2\lfloor\log_2 T\rfloor+1$ 이다. $T$ 를 백만으로 키워도 $39$ 개다.

직선 $y=x$ 에서는 분자와 분모의 절댓값이 $T$ 이하인 유리수 $q$ 마다 $(q,q)$ 가 유리점이고, 그런 $q$ 는 약 $1.2\thinspace T^2$ 개다. 두 곡선의 차이는 하나가 대수방정식의 해집합이고 다른 하나가 아니라는 것이다. 정리는 이 차이가 우연이 아니라고 말한다. 대수적인 부분을 떼어 내면 남은 부분의 유리점 개수는 $T$ 의 어떤 양수 거듭제곱보다도 느리게 는다.

# 정의

## 높이

기약분수 $a/b$ 의 **높이(height)** 는 $H(a/b)=\max(\vert a\vert,\vert b\vert)$ 다. 점 $x=(x_1,\dots,x_n)\in\mathbb Q^n$ 의 높이는 좌표 높이의 최댓값이다. $H(3/4)=4$ 이고 $H\bigl((-2,1/4)\bigr)=\max(2,4)=4$ 다.

집합 $X\subseteq\mathbb R^n$ 의 **셈 함수(counting function)** 를 다음으로 둔다.

$$
N(X,T)=\char35{}\lbrace x\in X\cap\mathbb Q^n: H(x)\le T\rbrace
$$

곡선 $y=2^x$ 를 $X$ 라 하면 높이 $4$ 이하의 유리점은 $(0,1)$, $(1,2)$, $(2,4)$, $(-1,1/2)$, $(-2,1/4)$ 이므로 $N(X,4)=5$ 다.

## 대수적 부분

실수 계수 다항식의 등식과 부등식을 유한 번 '그리고', '또는', '아니다'로 엮어 정해지는 $\mathbb R^n$ 의 부분집합을 반대수적 집합(semialgebraic set, 준대수 집합)이라 한다. $X$ 에 포함되는 연결 반대수적 집합 가운데 차원이 양수인 것들의 합집합을 $X^{\mathrm{alg}}$ 라 하고 **대수적 부분(algebraic part)** 이라 한다. 나머지 $X^{\mathrm{trans}}=X\setminus X^{\mathrm{alg}}$ 가 **초월적 부분(transcendental part)** 이다.

직선 $y=x$ 는 자기 자신이 반대수적이므로 $X^{\mathrm{trans}}$ 가 비어 있다. 곡선 $y=2^x$ 에서는 $X^{\mathrm{alg}}$ 가 비어 있다. 이 곡선의 한 구간에서 $0$ 이 아닌 다항식 $P$ 에 대해 $P(x,2^x)=0$ 이면, 해석함수의 유일성으로 모든 실수 $x$ 에서 성립한다. 그런데 $x$ 가 커지면 $2^x$ 의 가장 높은 거듭제곱이 든 항이 나머지 항을 압도하므로 그럴 수 없다.

# 성질

## 셈 정리

$X\subseteq\mathbb R^n$ 이 실수체 $(\mathbb R,+,\cdot,\lt)$ 를 확장한 o-최소 구조에서 정의 가능하면, 각 $\varepsilon\gt 0$ 에 대해 상수 $c(X,\varepsilon)$ 이 있어 모든 $T\ge 1$ 에서 다음이 성립한다.[^1]

$$
N(X^{\mathrm{trans}},T)\ \le\ c(X,\varepsilon)\thinspace T^{\varepsilon}
$$

대수적 부분을 빼는 것은 없앨 수 없는 조건이다. $X$ 가 직선 $y=x$ 의 선분 하나만 담아도, 그 선분 위의 유리점 때문에 $N(X,T)$ 가 $T^2$ 규모로 커진다. 기울기가 무리수인 직선 $y=\sqrt2\thinspace x$ 처럼 유리점이 원점 하나뿐인 직선도 있으므로, 직선을 담는 것만으로 유리점이 많아지지는 않는다.

증명은 상수 $c(X,\varepsilon)$ 을 명시하지 않는다. $Z\subseteq\mathbb R^m\times\mathbb R^n$ 이 정의 가능하고 $y\in\mathbb R^m$ 마다 올(fiber) $Z_y=\lbrace x:(y,x)\in Z\rbrace$ 를 두면, 올들의 족에 대해 상수를 $y$ 와 무관하게 잡을 수 있다.[^1]

## 증명의 요지

증명은 정의 가능 집합을 도함수가 작은 조각으로 나누는 매개변수화와, 한 조각의 유리점을 초곡면에 모으는 행렬식 방법으로 이루어진다.

첫째는 매개변수화(parameterization)다. $X\subseteq(0,1)^n$ 이 차원 $k$ 인 정의 가능 집합이고 $r$ 이 자연수이면, $(0,1)^k$ 에서 $X$ 로 가는 $C^r$ 사상 $\varphi_1,\dots,\varphi_m$ 이 있어 그 상들의 합집합이 $X$ 이고 $r$ 계 이하 모든 편도함수의 절댓값이 $1$ 이하다. 개수 $m$ 은 $X$ 와 $r$ 에 따라 정해지고 $T$ 와는 무관하다.[^1]

둘째는 행렬식 방법(determinant method)이다. 차수 $d$ 이하인 $n$ 변수 단항식의 개수를 $D$ 라 하고, 한 조각 위의 유리점 $D$ 개에서 단항식 값을 한 행씩 적어 $D\times D$ [행렬](matrices.md)을 만든다. 점들이 작은 상자 안에 있으면 [Taylor 정리](taylor-theorem.md)로 [행렬식](determinants.md)의 절댓값이 위에서 작게 묶인다. 한편 각 행에 그 점 좌표 분모의 곱의 $d$ 제곱을 곱하면 정수 행이 된다. 이 곱은 $T^{nd}$ 이하이므로 행렬식이 $0$ 이 아니면 절댓값이 $T^{-ndD}$ 이상이다. 두 한계가 맞지 않으면 행렬식이 $0$ 이고, 상자 안의 점들은 차수 $d$ 이하의 대수적 초곡면(algebraic hypersurface) 하나 위에 놓인다. 이 방법은 평면 곡선 위의 정수점을 센 Bombieri 와 Pila 의 논문에서 나왔다.[^2]

각 조각에 행렬식 방법을 쓰면 높이 $T$ 이하의 유리점이 $c\thinspace T^{\varepsilon}$ 개 이하의 초곡면 위에 모인다. 초곡면과 $X$ 의 교차가 $X$ 보다 차원이 낮은 점은 차원에 대한 귀납으로 센다. 곡선 $(x,2^x,0)$ 이 초곡면 $z=0$ 안에 통째로 들듯 교차의 차원이 낮아지지 않는 경우도 있다. 그런 점은 $X^{\mathrm{alg}}$ 에 든다는 것을 따로 보여 셈에서 뺀다.[^1]

# 활용

- [Manin–Mumford 추측](manin-mumford-conjecture.md). $g$ 차원 [아벨 다양체](abelian-varieties.md) $A$ 안의 곡선 $C$ 가 부분아벨다양체(abelian subvariety)의 이동(translate)이 아니면, $C$ 위의 꼬임점(torsion point)은 유한 개다. Pila 와 Zannier 는 균일화 사상(uniformization map) $\mathbb C^g\to A$ 로 $C$ 의 역상을 잡는다. 주기 격자의 기저로 쓴 실좌표에서는 꼬임점이 유리점이 된다. 이 유리점의 개수를 위 상한과 꼬임점 차수에 대한 Masser 의 하한으로 견주고, 격자 주기를 갖는 해석 집합 안의 반대수 곡선을 따로 분류해 증명을 마친다.[^3]
- [André–Oort 추측](andre-oort-conjecture.md). Pila 는 [모듈러 곡선](modular-curves.md)의 곱 $\mathbb C^n$ 에서, [복소 곱셈](complex-multiplication.md)을 갖는 특수점들의 Zariski 폐포(Zariski closure)가 특별한 부분다양체(special subvariety)의 유한 합집합임을 같은 전략으로 증명했다. [j 불변량](j-invariant.md) 함수를 기본영역(fundamental domain)에 제한한 것이 정의 가능하다는 것이 전제다.[^4]
- 하한과의 결합. 위 두 증명은 상한과 견줄 하한으로 Galois 궤도(Galois orbit)의 크기를 쓴다. Manin–Mumford 증명은 위수 $N$ 인 꼬임점의 Galois 켤레가 $N$ 의 양수 거듭제곱 개 이상이라는 Masser 의 하한을 쓴다.[^3] 켤레들은 모두 같은 정의 가능 집합 위의 점이 되므로, 하한의 지수보다 작은 $\varepsilon$ 으로 위 상한을 쓰면 $N$ 이 유계여야 한다.

[^1]: Jonathan Pila, A. J. Wilkie, *The rational points of a definable set*, Duke Mathematical Journal 133 (2006), no. 3, 591–616, DOI 10.1215/S0012-7094-06-13336-7.
[^2]: Enrico Bombieri, Jonathan Pila, *The number of integral points on arcs and ovals*, Duke Mathematical Journal 59 (1989), 337–357, DOI 10.1215/S0012-7094-89-05915-2.
[^3]: Jonathan Pila, Umberto Zannier, *Rational points in periodic analytic sets and the Manin–Mumford conjecture*, Rendiconti Lincei 19 (2008), no. 2, 149–162, DOI 10.4171/RLM/514, arXiv 0802.4016.
[^4]: Jonathan Pila, *O-minimality and the André–Oort conjecture for Cⁿ*, Annals of Mathematics 173 (2011), no. 3, 1779–1840, DOI 10.4007/annals.2011.173.3.11.

# 연관 문서

## 선수지식

- [o-최소성](o-minimality.md)

## 더 알아보기

- [Manin–Mumford 추측](manin-mumford-conjecture.md)
- [André–Oort 추측](andre-oort-conjecture.md)

#logic #number_theory #algebra #foundations
